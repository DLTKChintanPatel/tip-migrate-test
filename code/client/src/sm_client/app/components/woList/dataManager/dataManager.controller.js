'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';
import { gridOption } from '../../grid/grid.controller';
import controller from '../../../app.controller';
import lodash from 'lodash';
import queryBuild from '../../supplierManagement/purchasingDetail/queryBuild/queryBuild';
const REST = new WeakMap();

class DataManagerController extends ComponentController {
    constructor (dataService, DataManagerService, $state, $stateParams, $q,$scope, $localStorage, domain, $sessionStorage,$timeout,$element){
        super('dataManager', dataService, $state, $q, $scope);
        this.dataManagerService = DataManagerService;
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

        if (this.vari){
            this.dataManagerGridConfig = this.getDataManagerGridConfig(this.vari);
        } else {
            $scope.$on('LANGUAGE_READY',function(event,arg){
                self.vari = self.dataService.returnLanguage();
                self.dataManagerGridConfig = self.getDataManagerGridConfig(self.vari);
            });       
        }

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

        this.dataManagerGridContainer = 'dataManagerGridContainer';
        this.dataManagerGridData = [];
        this.dataManagerConfigGenericName = this.enums.DATAMANAGER_GRID_GENERIC_NAME;

        this.addDataSet = {};
        this.loadDataManagerGrid();
        this.loadDataSources();
        this.loadAllFrequencies();
        this.loadAllFrequenceIntervals();
    }

    setLanguage() {
        this.vari = this.dataService.returnLanguage();
    }       

    getDataManagerGridConfig(vari){
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.dataManagerService.getDataManagerGridColumns(vari[0]);
        gridConfig['columnAutoWidth'] = true;
        // gridConfig['editing'] =  {
        //     mode: 'row'
        // };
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
                self.loadAddDataSetModalWithRecordData();
            } else  if (clickedCell.column.dataField === "actionDeactivate") {
                angular.element('#DeleteDataSetModal').modal('show');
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

    initAddDataSet() {
        this.addDataSet = {};
        this.addDataSet.remainingColumns = [];
        this.addDataSet.selectedColumns = [];
        this.addDataSet.customFrequencyNumber = 2;
        this.addDataSet.customFrequencyType = 'weeks';
        this.addDataSet.updateFrequency = "monthly";
        // this.addDataSet.dataSource = this.dataSourcesData[0].qType;
    }

    loadAddDataSetModalWithRecordData() {
        this.initAddDataSet();
        this
            .dataService
            .getQueryDetails({
                "gDashboardConfigWebPk": this.lastClickedCell.data.gDashboardConfigWebPk
            })
            .then(data => {
                angular.element('#AddDataSetModal').modal('show');
            });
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
                    // if (this.dataSourcesData.length) {
                    //     this.addDataSet.dataSource = this.dataSourcesData[0];
                    // }
                    // this.dataSourcesData = [{
                    //     qType: 'NC', 
                    //     displayName: 'NONOCONFORMANCE'
                    // }, {
                    //     qType: 'AM', 
                    //     displayName: 'RANDONVALUE'
                    // }];
                }
            });
    }

    loadAllFrequencies() {
        this.frequencyOptions = [
            {
                displayLabel: 'Daily',
                value: 'daily'
            },
            {
                displayLabel: 'Hourly',
                value: 'hourly'
            },
            {
                displayLabel: 'Weekly',
                value: 'weekly'
            },
            {
                displayLabel: 'Monthly',
                value: 'monthly'
            },
            {
                displayLabel: 'Custom',
                value: 'custom'
            }
        ];
    }

    loadAllFrequenceIntervals() {
        this.frequencyIntervals = [
            {
                displayLabel: 'Days',
                value: 'days'
            },
            {
                displayLabel: 'Hours',
                value: 'hours'
            },
            {
                displayLabel: 'Weeks',
                value: 'weeks'
            },
            {
                displayLabel: 'Months',
                value: 'months'
            }
        ];
    }

    onChangeOfDataSource() {
        this
            .dataService
            .getFieldsForQueryType({
                 queryType: this.addDataSet.dataSource
            })
            .then(data => {
                $log.info('getFieldsForQueryType Received: ', data);
                if (data.data && data.data.message) {
                    this.$state.go('error', { data: data.data.message });                    
                } else{
                    this.fieldsForQueryType = data.data;
                    this.addDataSet.remainingColumns = angular.copy(this.fieldsForQueryType);
                    this.addDataSet.selectedColumns = [];
                    // this.fieldsForQueryType = [
                    //     {
                    //         "id":115,
                    //         "displayKey":"NC_NUMBER",
                    //         "groupingKey":"NC_INFO_GROUP",
                    //         "qOpGroupName":"text",
                    //         "dbField":"NONCONFORM.NCNUMBER"
                    //     },
                    //     {
                    //         "id":116,
                    //         "displayKey":"PART_NUMBER",
                    //         "groupingKey":"NC_INFO_GROUP",
                    //         "qOpGroupName":"text",
                    //         "dbField":"NONCONFORM.NC_PN"
                    //     },
                    //     {
                    //         "id":117,
                    //         "displayKey":"END_USE_PART_MODEL_NUM",
                    //         "groupingKey":"NC_INFO_GROUP",
                    //         "qOpGroupName":"text",
                    //         "dbField":"NONCONFORM.NC_MODEL_NUMBER"
                    //     }
                    // ];

                }
            });
    }

    loadDataManagerGrid() {
        let dummyData = [{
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
        }];
        this.dataManagerGridData = this.dataService.getQueries()
            .then(data => {
                $log.info('loadDataManagerGrid Received: ', data);
                if (data.data && data.data.message) {
                    this.$state.go('error', { data: data.data.message });                    
                }else{
                    this.dataManagerGridData = data.data;
                    // this.dataManagerGridData = dummyData;
                }
                this.normalizeScheduleData(this.dataManagerGridData);
            });

        // this.dataManagerGridData = dummyData;
    }

    normalizeScheduleData(dataManagerGridData) {
        for (var i = 0; i < dataManagerGridData.length; i++) {
            var record = dataManagerGridData[i];
            var scheduleValue = "";
            if (record.scheduleType) {
                scheduleValue = record.scheduleType;
            } else if (record.scheduleInterval && record.scheduleIntervalTime) {
                scheduleValue = record.scheduleIntervalTime + " " + record.scheduleInterval;
            }
            record.scheduleValue = scheduleValue;
        }
        
    }

    addDataset() {
        this.initAddDataSet();
        angular.element('#AddDataSetModal').modal('show');
    }

    saveUpdateDataSet() {
        var dataToBeSaved = {
            description: this.addDataSet.dataSetName,
            queryType: this.addDataSet.dataSource,
            scheduleType: this.addDataSet.updateFrequency
        };
        if (dataToBeSaved.scheduleType === 'custom') {
            dataToBeSaved['scheduleInterval'] = this.addDataSet.customFrequencyType;
            dataToBeSaved['scheduleIntervalTime'] = this.addDataSet.customFrequencyNumber;
        }
        dataToBeSaved.columnList = this.addDataSet.selectedColumns.map(function (rec) {
            return rec.id;
        });

        this
            .dataService
            .saveQuery(dataToBeSaved)
            .then(data => {
            });
    }
    
    deactivateDataSet() {
        this
            .dataService
            .deactivateDataSet({
                queryId: this.lastClickedCell.data.itemId
            })
            .then(data => {
                if (data.data && data.data.message) {
                    this.$state.go('error', { data: data.data.message });                    
                } else{
                    this.loadDataManagerGrid();
                }
            }, err => {
                this.loadDataManagerGrid();
            });
    }

    addToSelectedColumns() {
        if (this.addDataSet.columnsToSelect.length === 0) {
            return;
        }
        var removeIndex, valueSelected;
        for (var i = 0; i  < this.addDataSet.columnsToSelect.length; i++) {
            valueSelected = this.addDataSet.columnsToSelect[i];
            removeIndex = -1;
            for (var j = 0; j < this.addDataSet.remainingColumns.length; j++) {
                if (this.addDataSet.remainingColumns[j].id === valueSelected) {
                    removeIndex = j;
                    break;
                }
            }
            if (removeIndex !== -1) {
                var el = this.addDataSet.remainingColumns.splice(removeIndex, 1);
                this.addDataSet.selectedColumns.push(el[0]);
            }
        }
    }

    removeSelectedColumns() {
        if (this.addDataSet.columnsSelected.length === 0) {
            return;
        }

        var removeIndex, valueSelected;
        for (var i = 0; i  < this.addDataSet.columnsSelected.length; i++) {
            valueSelected = this.addDataSet.columnsSelected[i];
            removeIndex = -1;
            for (var j = 0; j < this.addDataSet.selectedColumns.length; j++) {
                if (this.addDataSet.selectedColumns[j].id === valueSelected) {
                    removeIndex = j;
                    break;
                }
            }
            if (removeIndex !== -1) {
                var el = this.addDataSet.selectedColumns.splice(removeIndex, 1);
                this.addDataSet.remainingColumns.push(el[0]);
            }
        }
    }
}
export default DataManagerController;
