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
            this.lang = this.vari[0];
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
        // this.loadDataSources();
        this.loadQueries();
        this.loadChartTypes();
        this.loadXAxisDropdownValues();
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
            if (typeof clickedCell.data === "undefined" || (clickedCell.column.dataField !== "actionDeactivate" && clickedCell.column.dataField !== "actionEdit")) {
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

    deactivateChart() {
        this
            .dataService
            .deactivateChart({
                chartId: this.lastClickedCell.data.chartId
            })
            .then(data => {
                if (data.data && data.data.message) {
                    this.$state.go('error', { data: data.data.message });                    
                } else{
                    this.loadChartWizardGrid();
                }
            }, err => {
                this.loadChartWizardGrid();
            });
    }

    loadAddChartModalWithRecordData() {
        this.initAddChart();
        this
            .dataService
            .getChart({
                "chartId": this.lastClickedCell.data.chartId
            })
            .then(data => {
                var chartDetails = data.data;
                var self = this;
                // itemId is the queryId
                if (chartDetails && chartDetails.itemId) {
                    var selectedQuery = this.queries.filter(function (query) {
                        return query.itemId === chartDetails.itemId;
                    })[0];

                    self.addChart.chartName = chartDetails.chartName;
                    self.addChart.chartType = chartDetails.chartType;
                    self.addChart.queryId = chartDetails.itemId;
                    // self.addChart.dataSource = chartDetails.queryType;
                    self.addChart.xAxis = "time";
                    self.addChart.yAxis = chartDetails.yAxisField;

                    this
                        .dataService
                        .getQueryDetails({
                            "gDashboardConfigWebPk": selectedQuery.gDashboardConfigWebPk
                        })
                        .then(data => {
                            var queryDetails = data.data;
                            this
                                .fetchFieldsForQueryType(queryDetails.queryType)
                                .then(function (data) {
                                    self.fieldsForQueryType = data.data;
                                    self.fieldsForYAxisDropDown = self.fieldsForQueryType.filter(function (item) {
                                        return queryDetails.columnList.indexOf(item.id) !== -1;
                                    });
                                    angular.element('#AddChartWizardModal').modal('show');

                                });
                        });
                }
            });
    }

    loadChartWizardGrid() {
        let dummyData = [
            {
                chartId: 1,
                chartName: 'My Chart',
                rStatus: 'Y',
                queryName: 'My Dataset',
                chartType: 'bar',
                lastModified: '2018-01-21 00:05:05'
            },
            {
                chartId: 2,
                chartName: 'My Chart 2',
                rStatus: 'N',
                queryName: 'My Dataset 2',
                chartType: 'bar',
                lastModified: '2018-01-15 00:05:05'
            },
            {
                chartId: 3,
                chartName: 'My Chart 3',
                rStatus: 'Y',
                queryName: 'My Dataset 3',
                chartType: 'bar',
                lastModified: '2018-01-11 00:05:05'
            },
        ];
        this.chartWizardGridData = this.dataService.getCharts({})
            .then(data => {
                $log.info('loadChartWizardGrid Received: ', data);
                if (data.data && data.data.message) {
                    this.$state.go('error', { data: data.data.message });                    
                }else{
                    this.chartWizardGridData = data.data;
                    // comment the below code once integrated with server side
                    this.chartWizardGridData = dummyData;
                }
            });
    }

    /* loadDataSources() {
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
    } */

    loadQueries() {
        this
            .dataService
            .getQueries()
            .then(data => {
                this.queries = data.data;
                // description, itemId, gDashboardConfigWebPk
            });
    }

    onChangeOfDataset(selQuery) {
        var self = this;
        var selectedQuery = this.queries.filter(function (rec) {
            return rec.itemId === self.addChart.queryId
        })[0];
        this
            .dataService
            .getQueryDetails({
                "gDashboardConfigWebPk": selectedQuery.gDashboardConfigWebPk
            })
            .then(data => {
                var queryDetails = data.data;
                this
                    .fetchFieldsForQueryType(queryDetails.queryType)
                    .then(function (data) {
                        self.fieldsForQueryType = data.data;
                        self.fieldsForYAxisDropDown = self.fieldsForQueryType.filter(function (item) {
                            return queryDetails.columnList.indexOf(item.id) !== -1;
                        });
                    });
            });
    }

    loadChartTypes() {
        this.chartTypes = [
            {
                displayLabel: 'Bar',
                value: 'bar'
            }/* ,
            {
                displayLabel: 'Line',
                value: 'line'
            } */
        ];
    }

    loadXAxisDropdownValues() {
        this.xAxisData = [
            {
                value: 'time',
                displayLabel: 'Time'
            }
        ];
    }

    fetchFieldsForQueryType(queryType) {
        return this
            .dataService
            .getFieldsForQueryType({
                queryType: queryType
            });
    }

    addChartMethod() {
        this.initAddChart();
        angular.element('#AddChartWizardModal').modal('show');
    }

    saveUpdateChart() {
        var dataToBeSaved = {
            chartName: this.addChart.chartName,
            chartType: this.addChart.chartType,
            queryId: this.addChart.queryId,
            yAxisColumn: this.addChart.yAxis,
        };

        var methodToBeCalled = 'saveChart';
        if (this.lastClickedCell && this.lastClickedCell.data && this.lastClickedCell.data.chartId) {
            dataToBeSaved['chartId'] =  this.lastClickedCell.data.chartId;
            methodToBeCalled = 'updateChart';
        }

        this
            .dataService[methodToBeCalled](dataToBeSaved)
            .then(data => {
                this.lastClickedCell = null;
                this.loadChartWizardGrid();
            }/* , err => {
                this.lastClickedCell = null;
                this.loadChartWizardGrid();
            } */);
    }

    initAddChart() {
        this.addChart = {};
        this.addChart.chartName = '';
        this.addChart.chartType = 'bar';
        this.addChart.dataSource = '';
        this.addChart.xAxis = 'time';
        this.addChart.yAxis = '';
    }
    /*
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
    */
}
export default ChartWizardController;
