// LINT_TAG 220C932BD19533266E7BDF7AA57A736DD1F8D3A8D82BB95388A0B3593EFED715
'use strict';
import $log from 'hlog';
import GTMasterController from '../gtMaster.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';
import { openMaintenanceDetails } from '../../../gageAndTool/common/maintenanceDetails/maintenanceDetails.controller';
import { openSupplierFindForm } from '../../../common/supplierFindForm/supplierFindForm.controller';
import { openProcedureCodeFindForm } from '../../../common/procedureCodeFindForm/procedureCodeFindForm.controller';

class GTMasterPreventiveMaintenanceController extends GTMasterController {
    constructor(gtMasterPreventiveMaintenanceService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile) {
        super(gtMasterPreventiveMaintenanceService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.$compile = $compile;
        this.fromState = $stateParams.fromState;
        this.gtMasterPreventiveMaintenanceService = gtMasterPreventiveMaintenanceService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = gtmasterdomain;
        this.oldRecord = {};
        this.preventiveMaintenanceDataEdited = false;
        this.preventiveMaintenanceGridContainer = this.enums.GT_PREVENTIVE_MAINTENANCE_GRID_CONTAINER;
        this.preventiveMaintenanceGridGenericName = this.enums.GT_PREVENTIVE_MAINTENANCE_GENERIC_NAME;
        this.gridPreventiveMaintenanceConfig = this.getPreventiveMaintenanceGridConfigs(this);
        this.gridCanEdit = !this.domain.viewOnly;

        let self = this;

        self.preventiveMaintenanceListGridData = [];
        // if (this.preventiveMaintenanceListGridData) {
        //     this.preventiveMaintenanceListGridData = this.preventiveMaintenanceListGridData;
        // }
        if (self.domain.currentSelectedRecord.toolNum) {
            self.getMasterPreventiveMaintenance();
        }
        $scope.$on('RECORD_CHANGED', function () {
            self.updateGridRow();
        });
        $scope.$on('DELETE_DATA', function () {
            self.updateGridRow();
        });
    }

    getgtMasterPreventiveMaintenance(req) {
        return this.dataService.getgtMasterPreventiveMaintenance(req).then(result=>result.data);
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.preventiveMaintenanceGridContainer);
        dataGrid.selectRows(this.currentSelectedRecord, false);
    }

    getMasterPreventiveMaintenance() {
        let params = {
            "toolNum":      this.domain.currentSelectedRecord.toolNum,
            "businessUnit": this.userData.businessUnit
        };
        this.getgtMasterPreventiveMaintenance(params)
            .then(data=>{
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessGTMasterQuery').modal('show');
                } else {
                    this.domain.gtMasterPreventMaintenanceData = data.gtPreventMaintenanceList;
                    this.currentRecordIndex = null;
                    this.currentSelectedRecord = null;
                    this.preventiveMaintenanceListGridData = this.domain.gtMasterPreventMaintenanceData;
                    this.preventiveMaintenanceDataEdited = false;
                }
            });
    }

    getPreventiveMaintenanceGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell',
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e, true );
            let dataGrid = getGridInstance(self.preventiveMaintenanceGridContainer);
            var keys = e.component.getSelectedRowKeys();
            if (self.preventiveMaintenanceListGridData && self.preventiveMaintenanceListGridData.length > 0) {
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes(0);
                    self.currentSelectedRecord = dataGrid.getKeyByRowIndex(0);
                    self.currentSelectedRecord = (self.preventiveMaintenanceListGridData && self.preventiveMaintenanceListGridData.length > 0) ? self.preventiveMaintenanceListGridData[0] : {};
                } else {
                    dataGrid.selectRows(self.currentSelectedRecord, false);
                    e.component.selectRowsByIndexes(self.preventiveMaintenanceListGridData.indexOf(self.currentSelectedRecord));
                    self.currentRecordIndex = self.preventiveMaintenanceListGridData.indexOf(self.currentSelectedRecord);
                    self.currentSelectedRecord = self.preventiveMaintenanceListGridData[self.preventiveMaintenanceListGridData.indexOf(self.currentSelectedRecord)];
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.currentRecordIndex = self.preventiveMaintenanceListGridData.indexOf(e.selectedRowsData[0]);
            self.currentSelectedRecord = self.preventiveMaintenanceListGridData[self.preventiveMaintenanceListGridData.indexOf(e.selectedRowsData[0])];
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.preventiveMaintenanceListGridData.indexOf(e.data);
            if (self.preventiveMaintenanceDataEdited == true && e.data != self.currentSelectedRecord) {
                e.cancel = true;
            } else {
                self.currentSelectedRecord = e.data;
                let dataGrid = getGridInstance(self.preventiveMaintenanceGridContainer);
                dataGrid.selectRows(self.currentSelectedRecord, false);
                self.oldRecord.gtMasterPk = e.data.gtMasterPk;
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.currentRecordIndex = self.preventiveMaintenanceListGridData.indexOf(e.selectedRowsData[0]);
            self.currentSelectedRecord = self.preventiveMaintenanceListGridData[self.preventiveMaintenanceListGridData.indexOf(e.selectedRowsData[0])];
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (self.preventiveMaintenanceDataEdited == false) {
                self.currentSelectedRecord = e.data;
                this.currentRecordIndex = this.preventiveMaintenanceListGridData.indexOf(e.data);
            }
            let dataGrid = getGridInstance(self.preventiveMaintenanceGridContainer);
            dataGrid.selectRows(self.currentSelectedRecord, false);
        };

        gridConfig.onCellClick = (e) => {
            if ((e.data && e.data.businessUnit != self.userData.businessUnit) || !this.gridCanEdit || this.domain.isGtMasterRecReadOnly) {
                e.component.columnOption("pmType", "allowEditing", false);
                e.component.columnOption("VNumber", "allowEditing", false);
                e.component.columnOption("commRefNum", "allowEditing", false);
                e.component.columnOption("maintainedIntOrExt", "allowEditing", false);
                e.component.columnOption("certificateNum", "allowEditing", false);
                e.component.columnOption("lastPmDate", "allowEditing", false);
                e.component.columnOption("pmDueDate", "allowEditing", false);
            } else {
                e.component.columnOption("pmType", "allowEditing", true);
                e.component.columnOption("VNumber", "allowEditing", true);
                e.component.columnOption("commRefNum", "allowEditing", true);
                e.component.columnOption("maintainedIntOrExt", "allowEditing", true);
                e.component.columnOption("certificateNum", "allowEditing", true);
                e.component.columnOption("lastPmDate", "allowEditing", true);
                e.component.columnOption("lastPmDate", "dataType", "date");
                e.component.columnOption("pmDueDate", "dataType", "date");
                e.component.columnOption("pmDueDate", "allowEditing", true);
            }

            if (self.preventiveMaintenanceDataEdited == true) {
                self.currentSelectedRecordCopy = angular.copy(e.data);
            } else {
                e.cancel = true;
            }
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'VNumber') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.VNumber) {
                            container.append(`${options.data.VNumber} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.isGtMasterRecReadOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openSupplierFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.VNumber,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value);
                                    self.preventiveMaintenanceDataEdited = true;
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.isGtMasterRecReadOnly) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openSupplierFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            "type":    "required",
                            "message": self.vari[0].ENTER_VALID_SUPPLIER
                        },
                    ];
                }
                if (col.dataField === 'commRefNum') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.commRefNum) {
                            container.append(`${options.data.commRefNum} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.isGtMasterRecReadOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openProcedureCodeFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.commRefNum,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value);
                                    self.preventiveMaintenanceDataEdited = true;
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.isGtMasterRecReadOnly) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openProcedureCodeFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            "type":    "required",
                            "message": self.vari[0].ENTER_VALID_PROCEDURE
                        },
                    ];
                }
                if (col.dataField === 'pmType') {
                    let pmTypeList = [ "New Article", "Weekly", "Monthly", "Quarterly", "Semi-Annual", "Annual", "Uses", "Interval" ];
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": pmTypeList
                            };
                            return dataSourceConfiguration;
                        },
                    };
                }
                if (col.dataField === 'maintainedIntOrExt') {
                    let IntOrExtList = [ "I", "E" ];
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": IntOrExtList
                            };
                            return dataSourceConfiguration;
                        },
                    };
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.dataField == "pmType") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.pmType = args.value;
                    self.preventiveMaintenanceDataEdited = true;
                };
            // } else if (e.dataField == "VNumber") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         e.row.data.VNumber = args.value;
            //         self.preventiveMaintenanceDataEdited = true;
            //     };
            // } else if (e.dataField == "commRefNum") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         e.row.data.commRefNum = args.value;
            //         self.preventiveMaintenanceDataEdited = true;
            //     };
            } else if (e.dataField == "maintainedIntOrExt") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.maintainedIntOrExt = args.value;
                    self.preventiveMaintenanceDataEdited = true;
                };
            } else if (e.dataField == "certificateNum") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.certificateNum = args.value;
                    self.preventiveMaintenanceDataEdited = true;
                };
            } else if (e.dataField == "lastPmDate") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.lastPmDate = args.value;
                    self.preventiveMaintenanceDataEdited = true;
                };
            } else if (e.dataField == "pmDueDate") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.pmDueDate = args.value;
                    self.preventiveMaintenanceDataEdited = true;
                };
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.preventiveMaintenanceGridContainer, self.preventiveMaintenanceGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.preventiveMaintenanceGridContainer, self.preventiveMaintenanceGridGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'pmType',
                "caption":   lang.PM_TYPE
            },
            {
                "alignment":    'center',
                "dataField":    'pmStatus',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.PM_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'VNumber',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'commRefNum',
                "caption":   lang.PROCEDURE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'maintainedIntOrExt',
                "caption":   lang.MAINTAINED_INTERNAL_EXTERNAL
            },
            {
                "alignment": 'center',
                "dataField": 'certificateNum',
                "caption":   lang.CERTIFICATE_NO
            },
            {
                "alignment": 'center',
                "dataField": 'lastPmDate',
                "dataType":  'date',
                "caption":   lang.DATE_LAST_MAINTAINED
            },
            {
                "alignment": 'center',
                "dataField": 'pmDueDate',
                "dataType":  'date',
                "caption":   lang.DATE_NEXT_PM_DUE
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.REVISED_BY
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.DATE_REVISED,
                "dataType":     'date',
            },
            {
                "alignment":    'center',
                "dataField":    'pmFrequency',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.USES_FREQUENCY
            },
            {
                "alignment":    'center',
                "dataField":    'pmCalUses',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.USES_SINCE_LAST_PM
            },

            {
                "alignment":    'center',
                "dataField":    'pmTotalNumUses',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.TOTAL_PM_USES_TO_DATE
            },
            {
                "alignment":    'center',
                "dataField":    'intervalType',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.INTERVAL_TYPE
            },
            {
                "alignment":    'center',
                "dataField":    'intervalsQtyToDate',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.CURRENT_INTERVAL
            },
            {
                "alignment":    'center',
                "dataField":    'pmLastIntervalCompleted',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.LAST_INTERVAL_COMPLETED
            },
            {
                "alignment":    'center',
                "dataField":    'pmIntervalFrequency',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.INTERVAL_FREQUENCY
            },
            {
                "alignment":    'center',
                "dataField":    'pmIntervalsDue',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.INTERVAL_DUE
            }

        ];
        return columns;
    }

    addPreventiveMaintenance() {
        this.preventiveMaintenanceNewRecord = true;
        this.preventiveMaintenanceDataEdited = true;
        let params = {
            "isNew":        true,
            "businessUnit": this.userData.businessUnit,
            "pmStatus":     "N"
        };

        if (this.preventiveMaintenanceListGridData.length > 0) {
            this.gridDataCopyBeforeInserting = angular.copy(this.preventiveMaintenanceListGridData);
        } else {
            this.gridDataCopyBeforeInserting = [];
            let param = angular.copy(params);
            param.pmType = "";
            this.gridDataCopyBeforeInserting.push(param);
        }

        this.preventiveMaintenanceListGridData.push(params);
        this.currentSelectedRecord = params;
    }

    rowCancelChanges() {
        this.currentRecordIndex = this.preventiveMaintenanceListGridData.indexOf(this.currentSelectedRecord);
        if (this.preventiveMaintenanceNewRecord == true) {
            this.preventiveMaintenanceListGridData.splice(this.currentRecordIndex, 1);
            if (this.preventiveMaintenanceListGridData.length > 0) {
                if (this.currentRecordIndex == 0) {
                    this.currentSelectedRecord = this.preventiveMaintenanceListGridData[this.currentRecordIndex];
                } else {
                    this.currentRecordIndex--;
                    this.currentSelectedRecord = this.preventiveMaintenanceListGridData[this.currentRecordIndex];
                }
                let dataGrid = getGridInstance(this.preventiveMaintenanceGridContainer);
                dataGrid.selectRows(this.currentSelectedRecord, false);
            }
        } else {
            this.currentSelectedRecord = this.currentSelectedRecordCopy;
            this.preventiveMaintenanceListGridData[this.currentRecordIndex] = this.currentSelectedRecordCopy;
        }
        this.preventiveMaintenanceDataEdited = false;
        this.preventiveMaintenanceNewRecord = false;
    }

    modelClickYes() {
        this.deletePreventiveMaintenance();
    }

    deleteTestStationData() {
        this.warningMessage = this.vari[0].DELETE_REC_YES_NO;
        angular.element('#yesNoPreventiveMaintenanceWarningModal').modal('show');
    }

    deletePreventiveMaintenance() {
        let params = {
            "toolNum":      this.domain.currentSelectedRecord.toolNum,
            "businessUnit": this.currentSelectedRecord.businessUnit,
            "pmType":       this.currentSelectedRecord.pmType,
            "isDeleted":    true
        };
        this.dataService.updateGtEscalationVoidDocument(params).then(result => {
            if (result.data.message) {
                this.warningMessage = result.data.message;
                angular.element('#gtMasterPreventiveMaintenanceWarningModal').modal('show');
            } else {
                this.domain.gtMasterPreventMaintenanceData = result.data.gtPreventMaintenanceList ? result.data.gtPreventMaintenanceList : [];
                this.preventiveMaintenanceListGridData = this.domain.gtMasterPreventMaintenanceData;
                this.preventiveMaintenanceDataEdited = false;
                this.preventiveMaintenanceNewRecord = false;
                this.currentSelectedRecord = this.preventiveMaintenanceListGridData[0] ? this.preventiveMaintenanceListGridData[0] : {};
                getGridInstance(this.preventiveMaintenanceGridContainer).refresh();
            }
        });
    }

    savePreventiveMaintenance() {
        let params = {
            "toolNum":      this.domain.currentSelectedRecord.toolNum,
            "businessUnit": this.currentSelectedRecord.businessUnit,
            "isNew":        this.currentSelectedRecord.isNew ? this.currentSelectedRecord.isNew : false
        };

        // for (var i = 0; i < data.length; i++) {
        let data = this.currentSelectedRecord;
        let exists = false;
        if (data.pmType) {
            if (this.gridDataCopyBeforeInserting) {
                for (var j = 0; j < this.gridDataCopyBeforeInserting.length; j++) {
                    exists = false;

                    if (this.gridDataCopyBeforeInserting[j].pmType && (this.gridDataCopyBeforeInserting[j].pmType == data.pmType)) {
                        exists = true;
                        break;
                    }
                }
            }
            if (!exists) {
                params.pmType =  data.pmType;
                params.commRefNum =  data.commRefNum;
                params.maintainedIntOrExt =  data.maintainedIntOrExt;
                params.lastPmDate =  data.lastPmDate ? this.dateToFrmtDate(data.lastPmDate) : data.lastPmDate;
                params.pmDueDate =  data.pmDueDate ? this.dateToFrmtDate(data.pmDueDate) : data.pmDueDate;
                params.certificateNum =  data.certificateNum;
                params.escPmDate =  data.escPmDate;
                params.escPmLoginid =  data.escPmLoginid;
                params.pmStatus =  data.pmStatus;
                params.pmComplete =  data.pmComplete ? data.pmComplete : "F";
                params.completeDate =  data.completeDate;
                params.ncsn =  data.ncsn;
                params.gtsn =  data.gtsn;
                params.nextPmDate =  data.nextPmDate;
                params.VNumber =  data.VNumber;
                params.pmFrequency =  data.pmFrequency;
                params.pmTotalNumUses =  data.pmTotalNumUses;
                params.pmCalUses =  data.pmCalUses;
                params.intervalType =  data.intervalType;
                params.pmIntervalFrequency =  data.pmIntervalFrequency;
                params.intervalsQtyToDate =  data.intervalsQtyToDate;
                params.gtPmSn = data.isNew ? 0 : data.gtPmSn;
                params.pmMaintUpdated =  data.pmMaintUpdated ? data.pmMaintUpdated : "F";
                params.pmIntervalsDue =  data.pmIntervalsDue;
                params.pmLastIntervalCompleted = data.pmLastIntervalCompleted;
                params.whoModified = this.userData.loginId;
                params.dateModified = this.getCurrentDate();
                params.businessUnit = data.businessUnit;
                params.isNew = data.isNew ? data.isNew : false;
            } else {
                this.warningMessage = this.vari[0].DUPLICATE_PREVENTIVE_MAINTENANCE_TYPE_EXISTS;
                angular.element('#gtMasterPreventiveMaintenanceWarningModal').modal('show');
            }
        } else {
            exists = true;
            this.warningMessage = this.vari[0].ENTER_PREVENTIVE_MAINTENANCE_TYPE;
            angular.element('#gtMasterPreventiveMaintenanceWarningModal').modal('show');
            //this.setParamOnError();
        }
        // }
        if (!exists) {
            this.dataService.updateGtEscalationVoidDocument(params).then(result => {
                if (result.data.message) {
                    this.warningMessage = result.data.message;
                    angular.element('#gtMasterPreventiveMaintenanceWarningModal').modal('show');
                } else {
                    this.domain.gtMasterPreventMaintenanceData = result.data.gtPreventMaintenanceList ? result.data.gtPreventMaintenanceList : [];
                    this.preventiveMaintenanceListGridData = this.domain.gtMasterPreventMaintenanceData;
                    this.preventiveMaintenanceDataEdited = false;
                    this.preventiveMaintenanceNewRecord = false;
                    this.currentSelectedRecord = this.preventiveMaintenanceListGridData[0] ? this.preventiveMaintenanceListGridData[0] : {};
                    getGridInstance(this.preventiveMaintenanceGridContainer).refresh();
                }
            });
        }
    }

    openSupplierFindForm () {
        if (this.gridCanEdit) {
            angular.element( '#supplierQuery' ).modal( 'show' );
            openSupplierFindForm( this );
        }
    }

    supplierFindFormGridClickOK ( selectedRow ) {
        angular.element( '#supplierQuery' ).modal( 'hide' );
        this.currentSelectedRecord.VNumber = selectedRow.supplierNumber;
        this.preventiveMaintenanceDataEdited = true;
    }

    validateSupplierAndGetSiteCodes() {
        //Do nothing
    }

    showMaintenanceDetails(controller) {
        openMaintenanceDetails(controller, controller.currentSelectedRecord);
    }

    openProcedureCodeFindForm() {
        if (this.gridCanEdit) {
            angular.element('#ProcedureCodeQuery').modal('show');
            openProcedureCodeFindForm(this);
        }
    }

    procedureCodeFindFormGridClickOK(selectedRow) {
        angular.element('#ProcedureCodeQuery').modal('hide');
        this.currentSelectedRecord.commRefNum = selectedRow[0].commRefNum;
        this.preventiveMaintenanceDataEdited = true;
    }

    getCurrentDate() {
        let currentDate = new Date();
        currentDate = this.dateToFrmtDate(currentDate);
        return currentDate;
    }
}

export default GTMasterPreventiveMaintenanceController;
