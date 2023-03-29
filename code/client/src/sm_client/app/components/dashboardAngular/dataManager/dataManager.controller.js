// LINT_TAG 55B17E05B7D0D296506CDEB42D10A2A3AAC9A3DBDA6B7F478F6367BFF59B82A8
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';
import { gridOption } from '../../grid/grid.controller';
import controller from '../../../app.controller';
import lodash, { forEach } from 'lodash';
import queryBuild from '../../supplierManagement/purchasingDetail/queryBuild/queryBuild';
import { openNotificationTemplateFindForm } from "../../common/notificationTemplateFindForm/notificationTemplateFindForm.controller";
const REST = new WeakMap();

class DataManagerController extends ComponentController {
    constructor (dataService, DataManagerService, $state, $stateParams, $q, $scope, $localStorage, domain, $sessionStorage, $timeout, $element, messageDialogBoxService) {
        super('dataManager', dataService, $state, $q, $scope);
        this.dataManagerService = DataManagerService;
        this.domain = domain;
        this.$localStorage = $localStorage;
        this.dataService = dataService;
        REST.set(this, dataService);
        this.$q = $q;
        this.messageDialogBoxService = messageDialogBoxService;
        // this.vari;

        super.activate();

        this.userData = this.dataService.getUser().getUserData();
        let lastPasswordChangeDate = this.userData.lastPasswordChangeDate;
        let frcPasswordChg = 0;

        this.setLanguage();

        var self = this;

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
            self.loadAggregateFunctions();
        });

        if (this.vari) {
            this.dataManagerGridConfig = this.getDataManagerGridConfig(this.vari);
            this.lang = this.vari[0];
        } else {
            $scope.$on('LANGUAGE_READY', function(event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.dataManagerGridConfig = self.getDataManagerGridConfig(self.vari);
                self.lang = self.vari[0];
                self.loadAggregateFunctions();
            });
        }

        $scope.$on('tip:logout', (event) => {
            $log.info("dashboarddataManager tip:logout");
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
            "messages": {
                "dxList-selectAll":              "Select all",
                "dxDataGrid-headerFilterOK":     "Ok",
                "dxDataGrid-headerFilterCancel": "Cancel",
                "dxDataGrid-noDataText":         "No data"
            }
        });

        this.dataManagerGridContainer = 'dataManagerGridContainer';
        this.dataManagerGridData = [];
        this.dataManagerConfigGenericName = this.enums.DATAMANAGER_GRID_GENERIC_NAME;

        this.isRstatus = false;
        this.addDataSet = {};
        this.isFreeFormDataset = false;
        this.isQueryViewLengthZero = false;
        this.isRequiredFieldEmpty = false;
        this.isFreeFormDataSetAllowed = this.userData.consolidatedSecurityGroup.allowFreeformToUser === "T"
        && this.userData.setupObj.allowFreeFormDataset === "T";
        this.loadDataManagerGrid();
        this.loadDataSources();
        this.loadAllFrequencies();
        this.loadAllFrequenceIntervals();
        // this.loadAllFieldOperators();
        if (this.vari) {
            this.loadAggregateFunctions();
        }
        this.entityMapping = {
            "AM":  "AM_RECORD",
            "CA":  "CORRECT",
            "IP":  "IP_RECORD",
            "NC":  "NONCONFORM",
            "RI":  "RI_RECORD",
            "FME": "FME_RECORD",
            "RSK": "RSK_RECORD"
        };

        this.dataSourceForFreeForm = [
            { "value": "AM_RECORD" },
            { "value": "CORRECT" },
            { "value": "IP_RECORD" },
            { "value": "NONCONFORM" },
            { "value": "RI_RECORD" },
            { "value": "FME_RECORD" },
            { "value": "RSK_RECORD" }
        ];

        this.avaliableBusinessUnitList = this.getAllowedBusinessunits();

        this.refreshedDataset = [];
    }

    setLanguage() {
        this.vari = this.dataService.returnLanguage();
        if (this.vari && this.vari.length > 0) {
            this.lang = this.vari[0];
        }
    }

    isAddDataSetModalSubmitBtnDisabled() {
        // return !!this.addDataSet.title && !!this.addChart.chartType ? false : true;
        if (!this.isFreeFormDataset) {
            var isDisabled = !!this.addDataSet.dataSetName &&
                !!this.addDataSet.dataSource &&
                !!this.addDataSet.updateFrequency &&
                !!this.addDataSet.aggregateFunction &&
                (this.addDataSet.selectedColumns && this.addDataSet.selectedColumns.length) ? false : true;

            if (!isDisabled && (this.addDataSet.aggregateFunction != "count")) {
                isDisabled =  !this.isAggregateColumnValid();
            }

            if (!isDisabled && this.addDataSet.updateFrequency === 'custom') {
                isDisabled = !this.isCustomFrequencyTypeValid();
            }
        } else {
            isDisabled = !this.addDataSet.description
            || this.addDataSet.description === ""
            || ((this.isDrillDown === "T" && this.addDataSet.fromClause === "")
            || (this.isDrillDown === "F" && this.addDataSet.query === "select count(*) from"));
        }

        return isDisabled;
    }

    isAggregateColumnValid() {
        let isValid = false;
        if (this.addDataSet.aggregateColumn != 0) {
            if (this.addDataSet.aggregateColumns.length > 0) {
                let aggregateColumns = this.addDataSet.aggregateColumns.filter(row => row.id == this.addDataSet.aggregateColumn);
                if (aggregateColumns.length > 0) {
                    isValid = true;
                }
            } else {
                isValid = true;
            }
        }
        return isValid;
    }

    isCustomFrequencyTypeValid() {
        let isNotValid = !!this.addDataSet.customFrequencyType &&
                    !!this.addDataSet.customFrequencyNumber ? false : true;
        try {
            let n = parseInt(this.addDataSet.customFrequencyNumber);
            if (n > 0) {
                isNotValid = false;
            } else {
                isNotValid = true;
            }
        } catch (e) {
            isNotValid = true;
        }
        return !isNotValid;
    }

    getDataManagerGridConfig(vari) {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.dataManagerService.getDataManagerGridColumns(vari[0]);
        gridConfig['columnAutoWidth'] = true;
        // gridConfig['editing'] =  {
        //     mode: 'row'
        // };
        gridConfig['bindingOptions'] =  {
            "dataSource":            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': true,
            'editing.allowAdding':   false,
        };
        gridConfig['filterRow'] = {
            "visible": true
        };
        gridConfig['paging'] = {
            "pageSize": 15
        };
        gridConfig['toolbarOptions'] = {};
        gridConfig['onCellClick'] = function (clickedCell) {
            if (typeof clickedCell.data === "undefined" || (clickedCell.column.dataField !== "actionDeactivate" && clickedCell.column.dataField !== "actionEdit")) {
                return;
            }

            self.lastClickedCell = clickedCell;
            if (clickedCell.column.dataField === "actionEdit") {
                self.loadAddDataSetModalWithRecordData();
            } else  if (clickedCell.column.dataField === "actionDeactivate" && clickedCell.row.data.rStatus === "A") {
                angular.element('#DeleteDataSetModal').modal('show');
            }
        };
        gridConfig['headerFilter'] = {
            "visible": false
        };
        gridConfig["export"] = {
            "enabled": false
        };
        gridConfig["columnChooser"] = {
            "enabled": false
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
        this.addDataSet.aggregateColumns = [];
        this.addDataSet.aggregateColumn = 0;
        this.addDataSet.aggregateFunction = '';
        this.addDataSet.pointsToPlot = 100;
        this.addDataSet.pointsToSave = 9999;
        this.queryView = [];
        let currentDate = this.dateToFrmtDateDetailed(new Date());
        this.addDataSet.dateModified = currentDate;
        this.addDataSet.whoModified = this.userData.loginId;
        this.addDataSet.isDefined = "T";
        this.addDataSet.query = "";
        this.addDataSet.selectClause = "";
        this.addDataSet.whereClause = "";
        this.addDataSet.fromClause = "";
        this.addDataSet.cronBusinessUnit = this.userData.businessUnit;
        this.isFreeFormDataset = false;
        this.isDrillDown = "";
        this.plusButtonClicked = false;
    }

    loadAddDataSetModalWithRecordData() {
        this.initAddDataSet();

        this
            .dataService
            .getQueryDetails({
                "gDashboardConfigWebPk": this.lastClickedCell.data.gDashboardConfigWebPk
            })
            .then(data => {
                var recordDetails = data.data;
                var self = this;
                if (recordDetails) {
                    this.setNotificationTemplateValue(self, recordDetails);
                    if (recordDetails.isDefined === "T" && recordDetails.queryType) {
                        this.fetchOperatorsForQueryType(recordDetails.queryType).then( res => {
                            self.fieldsForQueryType = res.data.fields;
                            self.addDataSet.remainingColumns = this.filterRemainingColumns(res.data);
                            self.addDataSet.selectedColumns = [];
                            self.fieldOperators = res.data && res.data.operations && res.data.operations.length ? res.data.operations : [];

                            angular.element('#AddDataSetModal').modal('show');
                            self.initQueryBuilder();
                            self.addDataSet.dataSetName = recordDetails.description;
                            self.addDataSet.dataSource = recordDetails.queryType;
                            self.addDataSet.updateFrequency = recordDetails.scheduleType;
                            self.addDataSet.customFrequencyNumber = recordDetails.scheduleIntervalTime ? parseInt(recordDetails.scheduleIntervalTime) : 2;
                            self.addDataSet.customFrequencyType = recordDetails.scheduleInterval;
                            // var selectedColumns = recordDetails.columnList;
                            self.addDataSet.aggregateFunction = recordDetails.aggregateFunction;
                            self.addDataSet.executeBusinessUnit = recordDetails.executeBusinessUnit;
                            self.addDataSet.aggregateColumn = parseInt(recordDetails.aggregateColumn);
                            self.addAggregateColumns();
                            self.onChangeOfAggregateFunction();
                            self.queryConditions = recordDetails.conditions || [];
                            self.normalizeQueryConditionsData();
                            self.addDataSet.columnsToSelect = recordDetails.columnList;
                            self.addToSelectedColumns();
                            self.loadExistingQuery();

                            self.addDataSet.pointsToPlot = recordDetails.pointsToPlot;
                            self.addDataSet.pointsToSave = recordDetails.pointsToSave;
                            self.addDataSet.alertHigh = recordDetails.alertHigh;
                            self.addDataSet.alertLow = recordDetails.alertLow;
                            self.addDataSet.alarmHigh = recordDetails.alarmHigh;
                            self.addDataSet.alarmLow = recordDetails.alarmLow;
                            self.addDataSet.trendHigh = recordDetails.trendHigh;
                            self.addDataSet.trendLow = recordDetails.trendLow;
                            self.addDataSet.dateModified = self.dateToFrmtDateDetailed(recordDetails.dateModified);
                            self.addDataSet.whoModified = recordDetails.whoModified;
                            self.addDataSet.isDefined = recordDetails.isDefined;
                            self.disableUniqueSelectedColumn(self, self.addDataSet.selectedColumns);
                        });
                    } else if (recordDetails.isDefined === "F") {
                        self.isFreeFormDataset = true;
                        self.addDataSet.dataSetName = recordDetails.description;
                        self.addDataSet.description = recordDetails.description;
                        self.addDataSet.dataSource = recordDetails.queryType;
                        self.addDataSet.updateFrequency = recordDetails.scheduleType;
                        self.addDataSet.customFrequencyNumber = recordDetails.scheduleIntervalTime ? parseInt(recordDetails.scheduleIntervalTime) : 2;
                        self.addDataSet.customFrequencyType = recordDetails.scheduleInterval;
                        self.addDataSet.executeBusinessUnit = recordDetails.executeBusinessUnit;
                        self.addDataSet.cronBusinessUnit = recordDetails.executeBusinessUnit;
                        if (recordDetails.drillDownTable && recordDetails.drillDownTable !== "") {
                            let queryClauses = self.parseQuery(recordDetails.freeFormQuery);
                            self.addDataSet.selectClause = queryClauses.selectClause;
                            self.addDataSet.fromClause = queryClauses.fromClause;
                            self.addDataSet.whereClause = queryClauses.whereClause;
                            self.isDrillDown = "T";
                        } else {
                            self.addDataSet.query = recordDetails.freeFormQuery;
                            self.isDrillDown = "F";
                        }

                        self.addDataSet.pointsToPlot = recordDetails.pointsToPlot;
                        self.addDataSet.pointsToSave = recordDetails.pointsToSave;
                        self.addDataSet.alertHigh = recordDetails.alertHigh;
                        self.addDataSet.alertLow = recordDetails.alertLow;
                        self.addDataSet.alarmHigh = recordDetails.alarmHigh;
                        self.addDataSet.alarmLow = recordDetails.alarmLow;
                        self.addDataSet.trendHigh = recordDetails.trendHigh;
                        self.addDataSet.trendLow = recordDetails.trendLow;
                        self.addDataSet.dateModified = self.dateToFrmtDateDetailed(recordDetails.dateModified);
                        self.addDataSet.whoModified = recordDetails.whoModified;
                        self.addDataSet.isDefined = recordDetails.isDefined;

                        self.plusButtonClicked = true;
                        angular.element('#AddDataSetModal').modal('show');
                    }
                    // var promise1 = this.fetchFieldsForQueryType(recordDetails.queryType).then(function (ret) {
                    //     self.fieldsForQueryType = ret.data;
                    //     self.addDataSet.remainingColumns = angular.copy(self.fieldsForQueryType);
                    //     self.addDataSet.selectedColumns = [];
                    //     return ret.data;
                    // });
                    // var promise2 = this.fetchOperatorsForQueryType(recordDetails.queryType).then(function(res) {
                    //     self.fieldOperators = res.data && res.data.operations && res.data.operations.length ? res.data.operations : [];
                    //     return res.data;
                    // });

                    // this.$q.all([ promise1, promise2 ]).then( () => {
                    //     angular.element('#AddDataSetModal').modal('show');
                    //     self.initQueryBuilder();
                    //     self.addDataSet.dataSetName = recordDetails.description;
                    //     self.addDataSet.dataSource = recordDetails.queryType;
                    //     self.addDataSet.updateFrequency = recordDetails.scheduleType;
                    //     self.addDataSet.customFrequencyNumber = recordDetails.scheduleIntervalTime ? parseInt(recordDetails.scheduleIntervalTime) : 2;
                    //     self.addDataSet.customFrequencyType = recordDetails.scheduleInterval;
                    //     // var selectedColumns = recordDetails.columnList;
                    //     self.addDataSet.aggregateFunction = recordDetails.aggregateFunction;
                    //     self.addDataSet.executeBusinessUnit = recordDetails.executeBusinessUnit;
                    //     self.addDataSet.aggregateColumn = parseInt(recordDetails.aggregateColumn);
                    //     self.addAggregateColumns();
                    //     self.onChangeOfAggregateFunction();
                    //     self.queryConditions = recordDetails.conditions || [];
                    //     self.normalizeQueryConditionsData();
                    //     self.addDataSet.columnsToSelect = recordDetails.columnList;
                    //     self.addToSelectedColumns();
                    //     self.loadExistingQuery();
                    // });
                }
            });
    }

    normalizeQueryConditionsData() {
        if (this.queryConditions && this.queryConditions.length) {
            this.queryConditions.forEach(function(item) {
                item.columnValue = parseInt(item.columnValue);
            });
        }
    }

    setUpDataForEditDataSet(data) {
        this.addDataSet.dataSetName = data.description;
        this.addDataSet.dataSource = data.queryType;
        this.addDataSet.updateFrequency = data.scheduleType;
        this.addDataSet.customFrequencyNumber = data.scheduleIntervalTime ? parseInt(data.scheduleIntervalTime) : 2;
        this.addDataSet.customFrequencyType = data.scheduleInterval;
        var selectedColumns = data.columnList || [];
        this.queryConditions = data.conditions || [];
        this.normalizeQueryConditionsData();
        // DS ==>  'SM'
        // this.queryConditions = data.conditions || [
        //     {
        //         "columnValue": 6,
        //         "operationValue": "4",
        //         "criteriaValue": [
        //         "End"
        //         ]
        //     },
        //     {
        //         "columnValue": 10,
        //         "operationValue": "5"
        //     },
        //     {
        //         "columnValue": 12,
        //         "operationValue": "3",
        //         "criteriaValue": [
        //         "ed"
        //         ]
        //     }
        // ];
        this
            .fetchFieldsForQueryType(this.addDataSet.dataSource)
            .then(res => {
                this.fieldsForQueryType = res.data;
                this.addDataSet.remainingColumns = this.filterRemainingColumns(res.data);
                this.addDataSet.selectedColumns = [];
                this.addDataSet.columnsToSelect = selectedColumns;
                this.addToSelectedColumns();
                this.loadExistingQuery();
                this.addAggregateColumns();
            });
    }

    loadDataSources() {
        this
            .dataService
            .getDataManagerDataSources()
            .then(data => {
                $log.info('loadDataSources Received: ', data);
                if (data.data && data.data.message) {
                    this.$state.go('error', { "data": data.data.message });
                } else {
                    this.dataSourcesData = data.data && data.data.queryTypes ? data.data.queryTypes : [];
                }
            });
    }

    loadAllFrequencies() {
        this.frequencyOptions = [
            {
                "displayLabel": 'Daily',
                "value":        'daily'
            },
            {
                "displayLabel": 'Hourly',
                "value":        'hourly'
            },
            {
                "displayLabel": 'Weekly',
                "value":        'weekly'
            },
            {
                "displayLabel": 'Monthly',
                "value":        'monthly'
            },
            {
                "displayLabel": 'Custom',
                "value":        'custom'
            }
        ];
    }

    loadAllFrequenceIntervals() {
        this.frequencyIntervals = [
            {
                "displayLabel": 'Days',
                "value":        'days'
            },
            {
                "displayLabel": 'Hours',
                "value":        'hours'
            },
            {
                "displayLabel": 'Weeks',
                "value":        'weeks'
            },
            {
                "displayLabel": 'Months',
                "value":        'months'
            }
        ];
    }

    // loadAllFieldOperators() {
    //     this
    //         .dataService
    //         .getAllFieldOperators({})
    //         .then(data => {
    //             this.fieldOperators = data.data.fieldOperators;
    //         });
    // }

    fetchFieldsForQueryType(queryType) {
        return this
            .dataService
            .getFieldsForQueryType({
                "queryType": queryType
            });
    }

    fetchOperatorsForQueryType(queryType) {
        return this
            .dataService
            .getOperatorsForQueryType({
                "queryType": queryType
            });
    }

    onChangeOfDataSource() {
        var self = this;
        if (!this.isFreeFormDataset) {
            this.fetchOperatorsForQueryType(this.addDataSet.dataSource).then( data => {
                $log.info("fetchOperatorsForQueryType result: ", data);
                self.fieldsForQueryType = data.data.fields;
                self.addDataSet.remainingColumns = this.filterRemainingColumns(data.data);
                self.addDataSet.selectedColumns = [];
                self.updateSelectedColumns(self, self.addDataSet.remainingColumns);
                self.addDataSet.aggregateColumn = 0;
                self.addDataSet.aggregateFunction = '';
                self.addAggregateColumns();

                self.fieldOperators = (data.data && data.data.operations && data.data.operations.length) ? data.data.operations : [];

                self.initQueryBuilder();
            });
        }

        // var promise1 = this.fetchFieldsForQueryType(this.addDataSet.dataSource).then(function (data) {
        //     self.fieldsForQueryType = data.data;
        //     self.addDataSet.remainingColumns = angular.copy(self.fieldsForQueryType);
        //     self.addDataSet.selectedColumns = [];
        //     self.updateSelectedColumns(self, self.addDataSet.remainingColumns);
        //     self.addDataSet.aggregateColumn = 0;
        //     self.addDataSet.aggregateFunction = '';
        //     self.addAggregateColumns();
        //     return data;
        // });
        // var promise2 = this.fetchOperatorsForQueryType(this.addDataSet.dataSource).then(function(data) {
        //     self.fieldOperators = (data.data && data.data.operations && data.data.operations.length) ? data.data.operations : [];
        //     return data.data;
        // });
        // this.$q.all( [ promise1, promise2 ] ).then(function (result) {
        //     self.initQueryBuilder();
        // });
    }

    updateSelectedColumns(scope, remainingColumns) {
        scope.addDataSet.columnsToSelect = [];
        let uniqueId = 0;
        if (this.addDataSet.dataSource) {
            uniqueId = scope.getUniqueIdByModule(this.addDataSet.dataSource);
        }
        if (uniqueId != 0 ) {
            for (var i = 0; i  < remainingColumns.length; i++) {
                if (remainingColumns[i].id == uniqueId) {
                    remainingColumns[i].isDisabled = true;
                    scope.addDataSet.columnsToSelect.push(remainingColumns[i].id);
                    scope.addToSelectedColumns();
                }
            }
        }
    }

    disableUniqueSelectedColumn(scope, selectedColumns) {
        let uniqueId = 0;
        if (this.addDataSet.dataSource) {
            uniqueId = scope.getUniqueIdByModule(this.addDataSet.dataSource);
        }
        let uniqueIndex = selectedColumns.findIndex(column => column.id = uniqueId);
        if (uniqueIndex > -1) {
            selectedColumns[uniqueIndex].isDisabled = true;
        }
    }

    getUniqueIdByModule(moduleName) {
        let uniqueId = 0;
        switch (this.addDataSet.dataSource) {
            case "NC":
                uniqueId = 115;
                this.aggregateFunctionDisabled = false;
                break;
            case "CA":
                uniqueId = 53;
                this.aggregateFunctionDisabled = false;
                break;
            case "AM":
                uniqueId = 21;
                this.aggregateFunctionDisabled = false;
                break;
            case "IP":
                uniqueId = 532;
                this.aggregateFunctionDisabled = false;
                break;
            case "RI":
                uniqueId = 356;
                this.aggregateFunctionDisabled = false;
                // this.addDataSet.aggregateFunction = this.aggregateFunctions[0].value;
                break;
            case "APQ":
                uniqueId = 912;
                this.aggregateFunctionDisabled = false;
                break;
            case "RSK":
                uniqueId = 1186;
                this.aggregateFunctionDisabled = false;
                break;
            case "FME":
                uniqueId = 1111;
                this.aggregateFunctionDisabled = false;
                break;
            case "CM":
                uniqueId = 1263;
                this.aggregateFunctionDisabled = false;
                break;
            default:
                break;
        }
        return uniqueId;
    }

    loadDataManagerGrid() {
        this.dataManagerGridData = this.dataService.getQueries()
            .then(data => {
                $log.info('loadDataManagerGrid Received: ', data);
                if (data.data && data.data.message) {
                    this.$state.go('error', { "data": data.data.message });
                } else {
                    this.dataManagerGridData = data.data;
                    // this.gridData = data.data;
                    // this.filterRstatus(this.gridData);
                }
                this.normalizeScheduleData(this.dataManagerGridData);
            });
    }
    /* This code is for toggling Active/Inactive rstatus*/

    // filterRstatus(result){
    //     var activeStatus = [];
    //     if(this.isRstatus){
    //         this.dataManagerGridData = result;
    //     }else{
    //         for(var i=0; i< result.length; i++){
    //             if(result[i].rStatus == "A"){
    //                 activeStatus.push(result[i]);
    //             }
    //         }
    //         this.dataManagerGridData = activeStatus;
    //     }
    // }

    // rstatusToggle(){
    //     this.filterRstatus(this.gridData);
    // }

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
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.dataManagerService.getDefaultEmailTemplate(params).then(data => {
            if (data.message) {
                let warningMessage = this.getVariMessage(result.data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.lastClickedCell = null;
                this.initAddDataSet();
                this.setNotificationTemplateValue(this, data);
                angular.element('#AddDataSetModal').modal('show');
            }
        });
    }

    saveUpdateDataSet() {
        var dataToBeSaved = {
            "description":       this.addDataSet.dataSetName,
            "queryType":         this.addDataSet.dataSource,
            "scheduleType":      this.addDataSet.updateFrequency,
            "aggregateFunction": this.addDataSet.aggregateFunction,
            "aggregateColumn":   this.addDataSet.aggregateColumn,
            "isDefined":         this.addDataSet.isDefined,

        };
        if (dataToBeSaved.scheduleType === 'custom') {
            dataToBeSaved['scheduleInterval'] = this.addDataSet.customFrequencyType;
            dataToBeSaved['scheduleIntervalTime'] = this.addDataSet.customFrequencyNumber;
        }
        dataToBeSaved.columnList = this.addDataSet.selectedColumns.map(function (rec) {
            return rec.id;
        });

        this.isRequiredFieldEmpty = false;
        dataToBeSaved.conditions = this.captureConditions();

        if (!this.isRequiredFieldEmpty) {
            var methodToBeCalled = 'saveQuery';
            if (this.lastClickedCell && this.lastClickedCell.data && this.lastClickedCell.data.gDashboardConfigWebPk) {
                dataToBeSaved['gDashboardConfigWebPk'] =  this.lastClickedCell.data.gDashboardConfigWebPk;
                dataToBeSaved['queryId'] =  this.lastClickedCell.data.itemId;
                methodToBeCalled = 'updateQuery';
                dataToBeSaved["businessUnit"] = this.addDataSet.executeBusinessUnit;
            } else {
                dataToBeSaved["businessUnit"] = this.userData.businessUnit;
            }

            dataToBeSaved.highAlert = this.addDataSet.alertHigh;
            dataToBeSaved.lowAlert = this.addDataSet.alertLow;
            dataToBeSaved.highAlarm = this.addDataSet.alarmHigh;
            dataToBeSaved.lowAlarm = this.addDataSet.alarmLow;
            dataToBeSaved.trendLow = this.addDataSet.trendLow;
            dataToBeSaved.trendHigh = this.addDataSet.trendHigh;
            dataToBeSaved.pointsToSave = this.addDataSet.pointsToSave;
            dataToBeSaved.pointsToPlot = this.addDataSet.pointsToPlot;
            dataToBeSaved.highAlertNotiTemplatePk = this.addDataSet.highAlertNotiTemplatePk;
            dataToBeSaved.lowAlertNotiTemplatePk = this.addDataSet.lowAlertNotiTemplatePk;

            if (this.isFreeFormDataset) {
                dataToBeSaved.sqlQuery = this.getFreeFormQuery();
                dataToBeSaved.businessUnit = this.addDataSet.cronBusinessUnit;
                dataToBeSaved.description = this.addDataSet.description;
                if (this.isDrillDown) {
                    dataToBeSaved.drillDownTable = this.addDataSet.fromClause;
                }
            } else {
                dataToBeSaved.drillDownTable = this.entityMapping[this.addDataSet.dataSource];
            }

            this.dataService[methodToBeCalled](dataToBeSaved).then(data => {
                this.lastClickedCell = null;
                this.loadDataManagerGrid();
            });

            angular.element('#AddDataSetModal').modal('hide');
        } else {
            let warningMessage = this.getVariMessage("REQUIRED_FIELDS_FOR_THE_QUERY_BUILDER_ARE_MISSING");
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    deactivateDataSet() {
        this
            .dataService
            .deactivateDataSet({
                "queryId": this.lastClickedCell.data.itemId
            })
            .then(data => {
                if (data.data && data.data.message) {
                    this.$state.go('error', { "data": data.data.message });
                } else {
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

    initQueryBuilder() {
        this.defaultQueryId = null;
        this.colsrc = {};
        this.columns = [];
        this.colsrc.columns = this.columns;
        this.ops = new Map(); // group name, then array of operations for that group
        this.opsrc = {};
        this.valsrc = {};
        this.queryView = [];
        this.bindCounter = 0;
        this.counter = 1;
        this.setupQueryBuilder();
    }

    addCondition() {
        var self = this;
        $log.info('addCondition:counter: ', this.counter);
        this.bindCounter++;
        let columnField = {
            "id":                this.counter++,
            "elementType":       "QBdropdownOper",
            "isRequired":        true,
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSourceName":    "colsrc",
            "dataSource":        this.colsrc,
            "dropdownselection": "columns",
            "bindValue":         "column" + this.bindCounter,
            "width":             'col-xs-12 col-sm-6 col-md-3 col-sm-2',
            "ngChangeEventName": "onColumnChange"
        };
        columnField.ngChangeEvent = (bindValue, id) => {
            self.onColumnChange(bindValue, id);
        };
        this.queryView.push(columnField);

        let operationField = {
            "id":                this.counter++,
            "elementType":       "QBdropdownOper",
            "isRequired":        true,
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSourceName":    "opsrc",
            "dataSource":        this.opsrc,
            "dropdownselection": "",
            "bindValue":         "operation" + this.bindCounter,
            "width":             'col-xs-12 col-sm-6 col-md-4 col-sm-2',
            "ngChangeEventName": "onOperationChange"
        };
        operationField.ngChangeEvent = (bindValue, id) => {
            self.onOperationChange(bindValue, id);
        };
        this.queryView.push(operationField);

        let criteriaField = {
            "id":               this.counter++,
            "elementType":      "QBinput",
            "isVisible":        true,
            "isReadOnly":       false,
            "isRequired":       false,
            "drawRedBorder":    false,
            "dataSourceName":   "valsrc",
            "dataSource":       this.valsrc,
            "bindValue":        "criteria" + this.bindCounter,
            "displayLabelID":   "BLANK",
            "width":            'col-xs-12 col-sm-6 col-md-4 col-sm-2',
            "ngClickEventName": "deleteCondition"
        };
        criteriaField.ngClickEvent = (id) => {
            self.deleteCondition(id);
        };
        this.queryView.push(criteriaField);
        this.lookUpUIElementById = super.createAndLoadLookUpMap([ this.queryView ]);
        if (this.queryView.length > 0) {
            this.isQueryViewLengthZero = false;
        }
        $log.info('addCondition:counter: ', this.counter);
    }

    setupQueryBuilder() {
        let fields = this.fieldsForQueryType;
        let operators = this.fieldOperators;

        for ( let item of fields ) {
            let newc = {
                "id":      item.id,
                "name":    this.getVariMessage(item.displayKey),
                "group":   this.getVariMessage(item.groupingKey),
                "opGroup": item.qOpGroupName
            };
            this.columns.push(newc);
        }
        // let newName;
        for ( let item2 of operators ) {
            let newo = {
                "id":         item2.id,
                "name":       this.getVariMessage(item2.displayKey),
                "opGroup":    item2.qOpGroupName,
                "valAllowed": item2.valueAllowed,
                "valType":    item2.valueType
            };
            if ( this.ops.get(item2.qOpGroupName) ) {
                this.ops.get(item2.qOpGroupName).push(newo);
            } else {
                this.ops.set(item2.qOpGroupName, [ newo ]);
            }
            if ( item2.choices ) {
                let myOptName = "op" + item2.id;
                let choices = [];
                for ( var choice of item2.choices ) {
                    let newSelect = {
                        "id": choice.id
                    };
                    if ( choice.name && choice.name.length > 0 ) {
                        newSelect.name = this.getVariMessage(choice.name);
                    } else {
                        newSelect.name = choice.id;
                    }
                    choices.push(newSelect);
                }
                this.valsrc[myOptName] = choices;
            }
        }
        let this_ = this;
        this.ops.forEach(function(val, key, map) {
            let name = "op" + key;
            this_.opsrc[name] = val;
        });
    }

    loadExistingQuery() {
        var newq = {
            "conditions": this.queryConditions
        };
        this.currentQuery = newq;
        this.prepareUIFields();
    }

    prepareUIFields() {
        this.isQueryViewLengthZero = false;
        let column = {
            // id: this.counter++,
                "elementType":       "QBdropdownOper",
                "displayLabelID":    "BLANK",
                "isRequired":        true,
                "isVisible":         true,
                "isReadOnly":        false,
                "datasourceName":    "colsrc",
                "dropdownselection": "columns",
                "width":             'col-xs-12 col-sm-6 col-md-3 col-sm-2',
                // bindValue: "column" + this.bindCounter,
                "ngChangeEventName": "onColumnChange"
            },
            operation = {
            // id: this.counter++,
                "elementType":       "QBdropdownOper",
                "displayLabelID":    "BLANK",
                "isRequired":        true,
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "opsrc",
                "width":             'col-xs-12 col-sm-6 col-md-4 col-sm-2',
                //dropdownselection: "ops",
                // bindValue: "operation" + this.bindCounter,
                "ngChangeEventName": "onOperationChange",
            },
            criteria = {
            // id: this.counter++,
            //elementType: "QBinput",
                "displayLabelID":   "CRITERIA",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "width":            'col-xs-12 col-sm-6 col-md-4 col-sm-2',
                // bindValue: "criteria" + this.bindCounter,
                "ngClickEventName": "deleteCondition"
            };

        this.queryView = [];
        this.counter = 1;
        this.bindCounter = 0;

        var self = this;
        if (this.currentQuery.conditions.length === 0) {
            this.isQueryViewLengthZero = true;
        }
        if (this.currentQuery && this.currentQuery.conditions) {
            this.currentQuery.conditions.forEach(function (item, index) {
                self.bindCounter++;
                $log.info("columnValue: " + item.columnValue);
                let columnField = angular.copy(column);
                columnField.id = self.counter++;
                columnField.bindValue = "column" + self.bindCounter;
                columnField.defaultValue = item.columnValue;
                columnField.dataSource = self.colsrc;
                columnField.dataSource[columnField.bindValue] = columnField.defaultValue;
                columnField.ngChangeEvent = (bindValue, id) => {
                    self.onColumnChange(bindValue, id);
                };

                let field = self.getColumnById(item.columnValue);
                let opGroup = "op" + field.opGroup;
                $log.info("prepareUIFields opGroup: " + opGroup);

                let operationField = angular.copy(operation);
                operationField.id = self.counter++;
                operationField.dropdownselection = opGroup;
                operationField.bindValue = "operation" + self.bindCounter;
                operationField.defaultValue = String(item.operationValue);
                operationField.dataSource = self.opsrc;
                operationField.dataSource[operationField.bindValue] = operationField.defaultValue;
                operationField.ngChangeEvent = (bindValue, id) => {
                    self.onOperationChange(bindValue, id);
                };

                let op = self.getOpById(item.operationValue);
                let oid = op.id;
                $log.info("prepareUIFields op: " + op);

                let criteriaField = angular.copy(criteria);
                criteriaField.id = self.counter++;
                criteriaField.bindValue = "criteria" + self.bindCounter;
                criteriaField.dataSource = self.valsrc;
                switch ( op.valType ) {
                    case "date":
                        criteriaField.elementType = "QBinputDate";
                        break;
                    case "number":
                        criteriaField.elementType = "QBinputNumber";
                        break;
                    case "doubledate":
                        criteriaField.elementType = "QBinputDoubledate";
                        break;
                    case "doublenumber":
                        criteriaField.elementType = "QBinputDoublenumber";
                        break;
                    case "choice":
                        criteriaField.elementType = "QBchoice";
                        criteriaField.dropdownselection = "op" + oid;
                        break;
                    case "choicemulti":
                        criteriaField.elementType = "QBchoicemulti";
                        criteriaField.dropdownselection = "op" + oid;
                        break;
                    default:
                        criteriaField.elementType = "QBinput";
                        break;
                }
                switch ( op.valType ) {
                    case "listtext":
                        criteriaField.defaultValue = item.criteriaValue.join(',');
                        criteriaField.dataSource[criteriaField.bindValue] = criteriaField.defaultValue;
                        break;
                    case "doubledate":
                    case "doublenumber":
                        criteriaField.defaultValue2 = item.criteriaValue[1];
                        criteriaField.bindValue2 = criteriaField.bindValue + "-2";
                        criteriaField.dataSource[criteriaField.bindValue2] = criteriaField.defaultValue2;
                        criteriaField.defaultValue = item.criteriaValue;
                        criteriaField.dataSource[criteriaField.bindValue] = criteriaField.defaultValue;
                        break;
                    case "choicemulti":
                        criteriaField.defaultValue = item.criteriaValue;
                        criteriaField.dataSource[criteriaField.bindValue] = criteriaField.defaultValue;
                        break;
                    default:
                        criteriaField.defaultValue = item.criteriaValue && item.criteriaValue.length ? item.criteriaValue[0] : null;
                        criteriaField.dataSource[criteriaField.bindValue] = criteriaField.defaultValue;
                        break;
                }
                criteriaField.ngClickEvent = (id) => {
                    self.deleteCondition(id);
                };
                if ( op.valAllowed === "F" ) {
                    criteriaField.isReadOnly = true;
                }

                self.queryView.push(columnField);
                self.queryView.push(operationField);
                self.queryView.push(criteriaField);
            });
        }
        //this.assignUILayoutDataSources(this.queryView);
        this.lookUpUIElementById = super.createAndLoadLookUpMap([ this.queryView ]);
    }

    getColumnById(cid) {
        return this.columns.find(function(o) {
            return o.id == cid;
        });
    }

    onColumnChange(bindValue, id) {
        let menu = this.lookUpUIElementById[id];
        let oid = menu.dataSource[menu.bindValue];
        $log.info("onColumnChange.oid = " + oid);
        let field = this.getColumnById(oid);
        let ogName = field.opGroup;
        $log.info("ogName: " + ogName);
        this.lookUpUIElementById[id + 1].dropdownselection = "op" + ogName;
        let selectedOp = this.lookUpUIElementById[id + 1];
        let selectedVal = this.lookUpUIElementById[id + 2];
        selectedOp.dataSource[selectedOp.bindValue] = "";
        selectedVal.dataSource[selectedVal.bindValue] = "";
        selectedVal.elementType = "QBinput";
    }

    onOperationChange(bindValue, id) {
        let menu = this.lookUpUIElementById[id];
        let oid = menu.dataSource[menu.bindValue];
        $log.info("onOperationChange.oid = " + oid);
        if ( oid ) {
            let op = this.getOpById(oid);
            var element = this.lookUpUIElementById[id + 1];
            element.elementType = "QBinput";
            if ( op.valAllowed == "F" ) {
                element.isReadOnly = true;
                element.dataSource[element.bindValue] = "";
            } else {
                element.isReadOnly = false;
                switch ( op.valType ) {
                    case "date":
                        element.elementType = "QBinputDate";
                        break;
                    case "number":
                        element.elementType = "QBinputNumber";
                        break;
                    case "doubledate":
                        element.elementType = "QBinputDoubledate";
                        break;
                    case "doublenumber":
                        element.elementType = "QBinputDoublenumber";
                        break;
                    case "choice":
                        element.elementType = "QBchoice";
                        element.dropdownselection = "op" + oid;
                        break;
                    case "choicemulti":
                        element.elementType = "QBchoicemulti";
                        element.dropdownselection = "op" + oid;
                        break;
                    default:
                        element.elementType = "QBinput";
                        break;
                }
            }
        }
    }

    captureConditions() {
        $log.info("captureConditions");
        let conditions = [];
        let delim = "[" + this.dataService.getListDelimiters() + "]";
        $log.info("delim: " + delim);
        let sreg = new RegExp(delim);
        $log.info("sreg: " + sreg);

        let self = this;

        let tempCondition = {};
        this.queryView.every((element, index) => {
            let key = null;
            switch ( index % 3 ) {
                case 0:
                    key = "columnValue";
                    if (element.dataSource && element.dataSource[element.bindValue]) {
                        tempCondition[key] = element.dataSource[element.bindValue];
                    } else {
                        this.isRequiredFieldEmpty = true;
                    }
                    break;
                case 1:
                    key = "operationValue";
                    if (element.dataSource && element.dataSource[element.bindValue]) {
                        tempCondition[key] = element.dataSource[element.bindValue];
                    } else {
                        this.isRequiredFieldEmpty = true;
                    }
                    break;
                case 2:
                    {
                        key = "criteriaValue";
                        let op = self.getOpById(tempCondition.operationValue);
                        if ( op.valAllowed == "T" ) {
                            switch ( op.valType ) {
                                case "listtext":
                                    {
                                        var result = [];
                                        let str = element.dataSource[element.bindValue];
                                        $log.info("str: " + str);
                                        let temp = str.split(sreg);
                                        temp.forEach(function(s) {
                                            $log.info("s: " + s);
                                            if ( s.trim() ) {
                                                result.push(s.trim());
                                            }
                                        });
                                        tempCondition[key] = result;
                                    }
                                    break;
                                case "doubledate":
                                    tempCondition[key] = [ self.dateToFrmtDate(element.dataSource[element.bindValue]) ];
                                    tempCondition[key].push(self.dateToFrmtDate(element.dataSource[element.bindValue2]));
                                    break;
                                case "doublenumber":
                                    tempCondition[key] = [ (element.dataSource[element.bindValue]) ];
                                    tempCondition[key].push(element.dataSource[element.bindValue2]);
                                    break;
                                case "date":
                                    {
                                        let tdate = element.dataSource[element.bindValue];
                                        let tstr = self.dateToFrmtDate(tdate);
                                        tempCondition[key] = [ tstr ];
                                    }
                                    break;
                                case "choicemulti":
                                    tempCondition[key] = element.dataSource[element.bindValue] == "" ? [] : element.dataSource[element.bindValue];
                                    break;
                                default:
                                    tempCondition[key] = [ (element.dataSource[element.bindValue]) ];
                                    break;
                            }
                        }

                        conditions.push(tempCondition);
                        tempCondition = {};
                    }
                    break;
                default:
                    break;
            }

            if (this.isRequiredFieldEmpty) {
                conditions = [];
                return false;
            }

            return true;
        });

        $log.info("captureConditions: " + JSON.stringify(conditions) );
        return  conditions;
    }

    deleteCondition(id) {
        var index = -1;
        var i;
        for (i in this.queryView) {
            if (this.queryView[i].id == id) {
                index = i;
                break;
            }
        }

        if (index !== -1) {
            for (var j = index - 2; j <= index; j++) {
                if (this.queryView[j].dataSource && this.queryView[j].bindValue) {
                    delete this.queryView[j].dataSource[this.queryView[j].bindValue];
                }
            }
            this.queryView.splice(index - 2, 3);
        }

        if (this.queryView.length === 0) {
            this.isQueryViewLengthZero = true;
        }
    }

    clearFilters() {
        $log.info("clear");
        try {
            while (this.queryView.length) {
                this.deleteCondition(this.queryView[2].id);
            }
        } catch (e) {
            // do nothing. this catch block is added so that the app doesnt break.
        }
    }

    getOpById(oid) {
        let iter = this.ops.values();
        let arr;
        while ( (arr = iter.next().value) ) {
            let op = arr.find((o) => {
                return o.id === oid;
            });
            if ( op ) {
                return op;
            }
        }
    }

    addAggregateColumns() {
        this.addDataSet.aggregateColumns = [];

        var fields = this.fieldsForQueryType;

        for ( var item of fields ) {
            if (item.qOpGroupName == 'number') {
                var newc = {
                    "id":      item.id,
                    "name":    this.getVariMessage(item.displayKey),
                    "group":   this.getVariMessage(item.groupingKey),
                    "opGroup": item.qOpGroupName
                };
                this.addDataSet.aggregateColumns.push(newc);
            }
        }
    }

    onChangeOfAggregateFunction() {
        this.aggregateColumnEnabled = (this.addDataSet.aggregateFunction != 'count');
        if (!this.aggregateColumnEnabled) {
            this.addDataSet.aggregateColumn = 0;
            if (this.addDataSet) {
                let uniqueId = this.getUniqueIdByModule(this.addDataSet.dataSource);
                this.addDataSet.aggregateColumn = uniqueId;
            }
        }
        // this.addDataSet.aggregateColumn = '';
        // this.addDataSet.aggregateFunction = '';

        // if (this.addDataSet.aggregateColumn != '') {
        //     let oid = this.addDataSet.aggregateColumn;
        //     $log.info(oid);
        //     let field = this.getColumnById(oid);
        //     // let op = this.getOpById(oid);
        //     $log.info(this.addDataSet.aggregateColumn + " " + field.opGroup);
        //     this.loadAggregateFunctions(field.opGroup);
        // }
    }

    loadAggregateFunctions() {
        this.aggregateFunctions = [
            {
                "id":           "1",
                "displayLabel": this.vari[0].AGGREGATE_COUNT,
                "value":        'count'
            },
            {
                "id":           "2",
                "displayLabel": this.vari[0].AGGREGATE_SUM,
                "value":        'sum'
            },
            {
                "id":           "3",
                "displayLabel": this.vari[0].AGGREGATE_AVG,
                "value":        'avg'
            }
        ];
    }

    onDatasetTypeChange() {
        if (this.addDataSet) {
            this.isFreeFormDataset = this.addDataSet.isDefined == "F" ? true : false;
        }
        if (this.addDataSet && this.addDataSet.dataSource) {
            this.onChangeOfDataSource();
        }
    }

    addFreeformQuery() {
        let warningMessage = this.vari[0].FREEFORM_QUERY_MODAL_TYPE_QUESTION;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.isDrillDown = "T";
                    this.addDataSet.selectClause = "count(*)";
                } else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                    this.isDrillDown = "F";
                    this.addDataSet.query = "select count(*) from";
                }
                this.plusButtonClicked = true;
            });
    }

    getAllowedBusinessunits() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        return this.dataService.getAllowedbusinessUnitList(params).then(result => {
            if (result.data.message) {
                this.messageDialogBoxService.show(result.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.avaliableBusinessUnitList = [];
                let idx = 1;
                result.data.businessUnitList.forEach(element => {
                    this.avaliableBusinessUnitList.push({
                        "id":    idx,
                        "value": element
                    });
                    idx++;
                });
                result.data.businessUnitList;
            }
        });
    }

    getFreeFormQuery() {
        let freeFormQuery = "";
        if (this.isDrillDown == "T") {
            freeFormQuery =  "SELECT " + this.addDataSet.selectClause
            + " FROM " + this.addDataSet.fromClause;
            if (this.addDataSet.whereClause && this.addDataSet.whereClause !== "") {
                freeFormQuery += " WHERE " + this.addDataSet.whereClause;
            }
        } else if (this.isDrillDown == "F") {
            freeFormQuery =  this.addDataSet.query;
        }
        return freeFormQuery;
    }

    parseQuery(sqlQuery) {
        sqlQuery = sqlQuery.toUpperCase();
        let res = {};
        if (sqlQuery.indexOf("WHERE") > -1) {
            let tokens = sqlQuery.split("WHERE");
            res.whereClause = tokens[1].trim();
            sqlQuery = tokens[0];
        }
        if (sqlQuery.indexOf("FROM") > -1) {
            let tokens = sqlQuery.split("FROM");
            res.fromClause = tokens[1].trim();
            sqlQuery = tokens[0];
        }
        if (sqlQuery.indexOf("SELECT") > -1) {
            let tokens = sqlQuery.split("SELECT");
            res.selectClause = tokens[1].trim();
        }
        return res;
    }

    testQuery() {
        if (!this.isTestQueryParamsValid()) {
            return;
        }

        let querySQL = this.getFreeFormQuery();
        if (!querySQL.toUpperCase().startsWith("SELECT")) {
            let warningMessage = this.vari[0].QUERY_MISSING_STARTING_SELECT;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        let params = {
            "querySQL":     querySQL,
            "businessUnit": this.userData.businessUnit
        };
        this.dataManagerService.testQuery(params).then(result => {
            if (result.data.message) {
                let warningMessage = this.getVariMessage(result.data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let successMessage = this.vari[0].SUCCESSFUL_QUERY_TEST.replace('%d%', result.data.queryResult);
                this.messageDialogBoxService.show(successMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    isTestQueryParamsValid() {
        let isValid = false;
        let warningMessage = "";
        if (this.isDrillDown === "T" && this.isNullOrEmptyString(this.addDataSet.selectClause)) {
            warningMessage = this.getVariMessage(this.vari[0].PROVIDE_SELECT_CLAUSE);
        } else if (this.isDrillDown === "T" && this.isNullOrEmptyString(this.addDataSet.fromClause)) {
            warningMessage = this.getVariMessage(this.vari[0].PROVIDE_FROM_CLAUSE);
        } else if (this.isDrillDown === "F" && (this.isNullOrEmptyString(this.addDataSet.query) || this.addDataSet.query === "select count(*) from")) {
            warningMessage = this.getVariMessage(this.vari[0].PROVIDE_VALID_QUERY);
        } else {
            isValid = true;
        }

        if (!isValid) {
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
        return isValid;
    }

    getKeyByValue(object, value) {
        return Object.keys(object).find(key => object[key] === value);
    }

    refreshData(self) {
        if (self.lastClickedCell && self.lastClickedCell.data && self.lastClickedCell.data.gDashboardConfigWebPk) {
            self.refreshedDataset.push(self.lastClickedCell.data.itemId);
            localStorage.setItem('refreshData', JSON.stringify(self.refreshedDataset));
        }
    }

    goBackToDashboard() {
        this.$state.go('app.dashboard');
    }

    testDefinedQuery() {
        if (!this.isTestDefinedQueryParamsValid()) {
            return;
        }

        var params = {
            "queryType":         this.addDataSet.dataSource,
            "aggregateFunction": this.addDataSet.aggregateFunction,
            "aggregateColumn":   this.addDataSet.aggregateColumn,

        };
        params.columnList = this.addDataSet.selectedColumns.map(function (rec) {
            return rec.id;
        });

        this.isRequiredFieldEmpty = false;
        params.conditions = this.captureConditions();

        if (!this.isRequiredFieldEmpty) {
            params.executeBusinessUnit = this.addDataSet.executeBusinessUnit ? this.addDataSet.executeBusinessUnit : this.userData.businessUnit;

            this.dataManagerService.testDefinedQuery(params).then(result => {
                if (result.data.message) {
                    let warningMessage = this.getVariMessage(result.data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let successMessage = this.vari[0].SUCCESSFUL_QUERY_TEST.replace('%d%', result.data.queryResult);
                    this.messageDialogBoxService.show(successMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        } else {
            let warningMessage = this.getVariMessage("REQUIRED_FIELDS_FOR_THE_QUERY_BUILDER_ARE_MISSING");
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    isTestDefinedQueryParamsValid() {
        let isValid = false;
        let warningMessage = "";
        if (!this.addDataSet.dataSource) {
            warningMessage = this.getVariMessage(this.vari[0].SELECT_DATASOURCE);
        } else if (!this.addDataSet.updateFrequency) {
            warningMessage = this.getVariMessage(this.vari[0].SELECT_UPDATE_FREQUENCY);
        } else if (this.addDataSet.updateFrequency === 'custom' && !this.isCustomFrequencyTypeValid()) {
            warningMessage = this.getVariMessage(this.vari[0].INVALID_CUSTOM_FREQUENCY);
        } else if (!(this.addDataSet.selectedColumns && this.addDataSet.selectedColumns.length > 0)) {
            warningMessage = this.getVariMessage(this.vari[0].SELECT_DRILLDOWN_COLUMNS);
        } else if (!this.addDataSet.aggregateFunction) {
            warningMessage = this.getVariMessage(this.vari[0].SELECT_AGGREGATE_FUCTION);
        } else if (this.addDataSet.aggregateFunction != "count" && !this.isAggregateColumnValid()) {
            warningMessage = this.getVariMessage(this.vari[0].SELECT_AGGREGATE_COLUMN);
        } else {
            isValid = true;
        }

        if (!isValid) {
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
        return isValid;
    }

    openNotificationTemplateFindForm(isFromHigh) {
        this.isFromHigh = isFromHigh;
        openNotificationTemplateFindForm(this, 'DASHBO');
    }

    notificationTemplateGridClickOK(template) {
        if (template) {
            if ( this.isFromHigh) {
                this.addDataSet.highAlertNotiTemplate = template.description;
                this.addDataSet.highAlertNotiTemplatePk = template.gNotificationTemplatePk;
            } else {
                this.addDataSet.lowAlertNotiTemplate = template.description;
                this.addDataSet.lowAlertNotiTemplatePk = template.gNotificationTemplatePk;
            }
        }
    }

    setNotificationTemplateValue(self, data) {
        self.addDataSet.highAlertNotiTemplate = data.highAlertNotiTemplate;
        self.addDataSet.highAlertNotiTemplatePk = data.highAlertNotiTemplatePk;
        self.addDataSet.lowAlertNotiTemplate = data.lowAlertNotiTemplate;
        self.addDataSet.lowAlertNotiTemplatePk = data.lowAlertNotiTemplatePk;
    }
    filterRemainingColumns(data) {
        let remColumns = [];
        lodash.forEach(data.fields, (field)=>{
            let fieldName = field.dbField;
            if (fieldName.includes("SHAND_")) {
                if (data.specialHandlingMaps.hasOwnProperty(fieldName)) {
                    remColumns.push(field);
                }
            } else {
                remColumns.push(field);
            }
        });
        return remColumns;
    }
}
export default DataManagerController;
