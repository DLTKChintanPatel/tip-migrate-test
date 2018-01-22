'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';
import { gridOption } from '../../grid/grid.controller';
import controller from '../../../app.controller';
import lodash from 'lodash';
// import queryBuild from '../../supplierManagement/purchasingDetail/queryBuild/queryBuild';
const REST = new WeakMap();

class ChartWizardController extends ComponentController {
    constructor (dataService, ChartWizardService, $state, $stateParams, $q,$scope, $localStorage, domain, $sessionStorage,$timeout,$element){
        super('chartWizard', dataService, $state, $q, $scope);
        this.ChartWizardService = ChartWizardService;
        this.domain = domain;
        this.$localStorage = $localStorage;
        this.dataService = dataService;
        REST.set(this, dataService);   
        this.vari;

        super.activate();
        
        this.userData = this.dataService.getUser().getUserData();
        let lastPasswordChangeDate = this.userData.lastPasswordChangeDate;
        let frcPasswordChg = 0;
        
        let hasLangObj = this.userData.hasLangObj;
        if(!hasLangObj){
            let loginIdObj ={loginId:this.userData.loginId};
            REST.get(this).getLanguagePreferanceFromDB(loginIdObj).then(result =>{
                console.log("PREFERED LANGUAGE",result.data);
                    // console.log("LDATA",JSON.parse(resultLang.data.ldata));
                    // let tempLData = JSON.parse(result.data.ldata);
                    let tempLData = null;
                    let langObj = {}
                    let mruObj = {}
                    if(tempLData == null){
                        mruObj = {
                            workorder: [], 
                        }
                        langObj = {
                        language: 'en_US'
                        }
                        tempLData = {workorder: [],language: 'en_US'}
                    }else{
                        langObj = {
                            language: tempLData.language
                        }
                    }
                    REST.get(this).getLanguage(langObj).then(resultLang => {
                        this.language = resultLang.data;
                        REST.get(this).setLanguage(this.language);
                        this.userData.hasLangObj = true;
                        this.setLanguage();
                    });
                    console.log("tempLData",tempLData);
                    REST.get(this).setMRUToDataService(tempLData);   
            });
        }else{
            this.setLanguage();
        }      

        var self = this;   

        $scope.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
            $log.info("woList tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
         

        Globalize.addCultureInfo("en", {
            messages: {
                "dxList-selectAll": "Select all",
                "dxDataGrid-headerFilterOK": "Ok",
                "dxDataGrid-headerFilterCancel": "Cancel",
                "dxDataGrid-noDataText": "No data"
            }
        });

        if (this.vari){
            this.chartWizardGridConfig = this.getChartWizardGridConfig(this.vari);
        } else {
            $scope.$on('LANGUAGE_READY',function(event,arg){
                self.vari = self.dataService.returnLanguage();
                self.chartWizardGridConfig = self.getChartWizardGridConfig(self.vari);
            });       
        }

        this.chartWizardGridContainer = 'chartWizardGridContainer';
        this.chartWizardGridData = [];
        this.chartWizardConfigGenericName = this.enums.CHARTWIZARD_GRID_GENERIC_NAME;

        this.addChart = {};
        this.loadChartWizardGrid();
        this.loadDataSources();
        this.loadChartTypes();
    }

    setLanguage() {
        this.vari = this.dataService.returnLanguage();
    }       

    getChartWizardGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.ChartWizardService.getChartWizardGridColumns(self.vari[0]);
        gridConfig['columnAutoWidth'] = true;

        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
            'editing.allowUpdating': false,  
            'editing.allowDeleting': true, 
            'editing.allowAdding': false, 
        };
        gridConfig['filterRow']= {
            visible: true
        };
        gridConfig['toolbarOptions'] = {};
        gridConfig['onCellClick'] = function (clickedCell) {
            if (clickedCell.column.dataField !== "actionDeactivate" && clickedCell.column.dataField !== "actionEdit") {
                return;
            }
            self.lastClickedCell = clickedCell;
            if (clickedCell.column.dataField === "actionEdit") {
                self.loadAddChartModalWithRecordData();
            } else  if (clickedCell.column.dataField === "actionDeactivate") {
                angular.element('#DeleteChartModal').modal('show');
            }
        };
        gridConfig['headerFilter'] = {
            visible: false
        };
        gridConfig["export"] = {
            enabled: false
        };
        gridConfig["columnChooser"] = {
            enabled: false
        };
        // gridConfig['stateStoring'] = initGridStateStoring(this, this.caListGridContainer, this.caListConfigGenericName);                                                    
        // gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.caListGridContainer, this.caListConfigGenericName, this.gridConfigList, this.vari[0], this.qyeryButton);
        return gridConfig;   
    }

    loadChartWizardGrid() {
        let dummyData = [
            {
                description: 'ABCD',
                scheduleType: 'weekly',
                lastModified: '2018-01-20 08:05:19',
                gDashboardConfigWebPk: 1,
                rStatus: 'N',
            }, {
                description: 'PQRS',
                scheduleType: 'monthly',
                lastModified: '2017-09-15 04:55:37',
                gDashboardConfigWebPk: 2,
                rStatus: 'Y'
            }, {
                description: 'XYZ',
                scheduleType: 'daily',
                lastModified: '2018-01-11 18:02:19',
                gDashboardConfigWebPk: 3,
                rStatus: 'Y',
            }, {
                description: 'UVW',
                scheduleType: 'annually',
                lastModified: '2018-01-19 01:01:01',
                gDashboardConfigWebPk: 4,
                rStatus: 'N'
            }
        ];
        this.chartWizardGridData = this.dataService.getCharts({})
            .then(data => {
                $log.info('loadChartWizardGrid Received: ', data);
                if (data.data && data.data.message) {
                    this.$state.go('error', { data: data.data.message });                    
                }else{
                    this.chartWizardGridData = data.data;
                    // this.chartWizardGridData = dummyData;
                }
                // this.normalizeScheduleData(this.chartWizardGridData);
            });

        // this.chartWizardGridData = dummyData;
    }

    loadDataSources() {
        this
            .dataService
            .getDataManagerDataSources()
            .then(data => {
                $log.info('loadDataSources Received: ', data);
                if (data.data && data.data.message) {
                    this.$state.go('error', { data: data.data.message });                    
                }else{
                    this.dataSourcesData = data.data && data.data.queryTypes ? data.data.queryTypes : [];
                }
            });
    }

    loadChartTypes() {
        this.chartTypes = [
            {
                displayLabel: 'Bar',
                value: 'bar'
            },
            {
                displayLabel: 'Line',
                value: 'line'
            }
        ];
    }

    addChartMethod() {
        this.initAddChart();
        angular.element('#AddChartWizardModal').modal('show');
    }

    initAddChart() {
        this.addChart = {};
        this.addChart.chartName = '';
        this.addChart.chartType = 'bar';
        this.addChart.dataSource = '';
        this.addChart.xAxis = 'time';
        this.addChart.yAxis = '';
    }

    getChartsData() {
        this.dataService.getChartsData({}).then(data => { });
    }
    getChart() {
        this.dataService.getChart({ chartId: 1 }).then(data => { });
    }
    disableChart() {
        this.dataService.disableChart({ chartId: 1 }).then(data => { });
    }
    saveChart() {
        this.dataService.saveChart({ chartName: 'Dummy Chart', queryType: 'NC', chartType: 'bar' }).then(data => { });
    }
    
    addChartToDashboard() {
        this.dataService.addChartToDashboard({
            chartId: 1,
            userType: 'INTERNAL'
        }).then(data => { });
    }

    removeChartFromDashboard() {
        this.dataService.removeChartFromDashboard({
            chartId: 1,
            userType: 'INTERNAL'
        }).then(data => { });
    }

    assignChartToDashboard() {
        this.dataService.assignChartToDashboard({
            chartId: 1,
            userType: 'INTERNAL'
        }).then(data => { });
    }

    refreshChart() {
        this.dataService.refreshChart({
            chartId: 1
        }).then(data => { });
    }

    loadChartData() {
        this.dataService.loadChartData({
            userType: 'INTERNAL'
        }).then(data => { });
    }

}
export default ChartWizardController;
