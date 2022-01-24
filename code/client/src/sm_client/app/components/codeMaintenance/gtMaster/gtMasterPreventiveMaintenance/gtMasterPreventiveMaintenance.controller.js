// LINT_TAG 8D450E3D68DD917D18F6983C9FF1FE7B7E216028B8A3457F23F30130E87E37F3
'use strict';
import $log from 'hlog';
import GTMasterController from '../gtMaster.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';
import { openMaintenanceDetails } from '../../../gageAndTool/common/maintenanceDetails/maintenanceDetails.controller';
import { openSupplierFindForm } from '../../../common/supplierFindForm/supplierFindForm.controller';
import { openProcedureCodeFindForm } from '../../../common/procedureCodeFindForm/procedureCodeFindForm.controller';

class GTMasterPreventiveMaintenanceController extends GTMasterController {
    constructor(gtMasterPreventiveMaintenanceService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gttypedomain, messageDialogBoxService, notificationService) {
        super(gtMasterPreventiveMaintenanceService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gttypedomain, messageDialogBoxService, notificationService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.$compile = $compile;
        this.fromState = $stateParams.fromState;
        this.timeout = $timeout;
        this.gtMasterPreventiveMaintenanceService = gtMasterPreventiveMaintenanceService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = gtmasterdomain;
        this.oldRecord = {};
        this.findFormLoaded = {};
        this.tabViewOnly = !this.doesUserHaveEditAccessOnTab("GTtsPreventiveMaintenance232");
        this.preventiveMaintenanceDataEdited = false;
        this.preventiveMaintenanceGridContainer = this.enums.GT_PREVENTIVE_MAINTENANCE_GRID_CONTAINER;
        this.preventiveMaintenanceGridGenericName = this.enums.GT_PREVENTIVE_MAINTENANCE_GENERIC_NAME;
        this.gridPreventiveMaintenanceConfig = this.getPreventiveMaintenanceGridConfigs(this);
        this.gridCanEdit = !this.tabViewOnly;
        if (this.domain.isAuthorizedAccess) {
            this.validateGtUnAuthorizedAccess("GTtsPreventiveMaintenance232");
        }

        let self = this;
        this.getIntervalTypes();
        self.preventiveMaintenanceListGridData = [];
        // if (this.preventiveMaintenanceListGridData) {
        //     this.preventiveMaintenanceListGridData = this.preventiveMaintenanceListGridData;
        // }
        if (self.domain.currentSelectedRecord && self.domain.currentSelectedRecord.toolNum) {
            self.getMasterPreventiveMaintenance();
        }
        $scope.$on('RECORD_CHANGED', function () {
            self.getMasterPreventiveMaintenance();
        });
        $scope.$on('DELETE_DATA', function () {
            self.updateGridRow();
            self.getMasterPreventiveMaintenance();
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
        let tempCurrentRecordIndex = this.currentRecordIndex ? this.currentRecordIndex : 0;
        this.getgtMasterPreventiveMaintenance(params)
            .then(data=>{
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessGTMasterQuery').modal('show');
                } else {
                    this.domain.gtMasterPreventMaintenanceData = data.gtPreventMaintenanceList;
                    this.currentRecordIndex = null;
                    this.currentSelectedRecord = {};
                    this.currentSelectedRecordCopy = {};
                    this.preventiveMaintenanceListGridData = this.domain.gtMasterPreventMaintenanceData;
                    this.preventiveMaintenanceDataEdited = false;
                    if (!this.domain.viewOnly) {
                        //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                        this.checkRecordLockStatus(this.domain.currentSelectedRecord.toolNum).then(data => {
                            if (!this.objectIsEmpty(data)) {
                                if (data.message) {
                                    this.warningMessage = this.getVariMessage(data.message);
                                    angular.element('#gtMasterPreventiveMaintenanceWarningModal').modal('show');
                                } else if (data.isLocked && this.domain.lockedByOther) {
                                    this.domain.viewOnly = true;
                                    this.tabViewOnly = true;
                                    if (data.lockedBy != this.userData.loginId) {
                                        this.warningMessage = this.generateRecordLockInfoMessage(data);
                                        angular.element('#gtMasterPreventiveMaintenanceWarningModal').modal('show');
                                    }
                                } else {
                                    if (this.notificationService) {
                                        this.notificationService.subscribe("GT" + this.domain.currentSelectedRecord.toolNum + this.userData.businessUnit, this);
                                    }
                                }
                            }
                        });
                    }

                    if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.toolNum) {
                        if (this.notificationService) {
                            this.notificationService.subscribe("GT" + this.domain.currentSelectedRecord.toolNum + this.userData.businessUnit, this);
                        }
                    }
                    getGridInstance(this.preventiveMaintenanceGridContainer).refresh();
                    this.timeout(() => {
                        if (data.gtPreventMaintenanceList && data.gtPreventMaintenanceList.length) {
                            let dataGrid = getGridInstance(this.preventiveMaintenanceGridContainer);
                            dataGrid.selectRowsByIndexes([ tempCurrentRecordIndex ]);
                        }
                    }, 150);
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
                    self.currentRecordIndex = 0;
                    self.currentSelectedRecord = e.component.getKeyByRowIndex(0);
                    self.currentSelectedRecordCopy = angular.copy(self.currentSelectedRecord);
                } else {
                    dataGrid.selectRows(self.currentSelectedRecord, false);
                    e.component.selectRowsByIndexes(self.preventiveMaintenanceListGridData.indexOf(self.currentSelectedRecord));
                    self.currentRecordIndex = e.component.getRowIndexByKey(self.currentSelectedRecord);
                }
            }
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.preventiveMaintenanceListGridData.indexOf(e.data);
            if (self.preventiveMaintenanceDataEdited == true && e.data != self.currentSelectedRecord) {
                e.cancel = true;
            } else {
                self.currentSelectedRecord = e.data;
                if (!self.preventiveMaintenanceDataEdited) {
                    self.currentSelectedRecordCopy = angular.copy(self.currentSelectedRecord);
                }
                let dataGrid = getGridInstance(self.preventiveMaintenanceGridContainer);
                dataGrid.selectRows(self.currentSelectedRecord, false);
                self.oldRecord.gtMasterPk = e.data.gtMasterPk;
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.currentRecordIndex = e.component.getRowIndexByKey(e.selectedRowsData[0]);
            self.currentSelectedRecord = e.selectedRowKeys[0];
            if (!self.preventiveMaintenanceDataEdited) {
                self.currentSelectedRecordCopy = angular.copy(self.currentSelectedRecord);
            }
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (!self.preventiveMaintenanceDataEdited) {
                    self.currentSelectedRecord = e.data;
                    self.currentSelectedRecordCopy = angular.copy(self.currentSelectedRecord);
                    this.currentRecordIndex = e.component.getRowIndexByKey(e.key);
                }
                let dataGrid = getGridInstance(self.preventiveMaintenanceGridContainer);
                dataGrid.selectRows(self.currentSelectedRecord, false);
            }
        };

        gridConfig.onCellClick = (e) => {
            if ((e.data && e.data.businessUnit != self.userData.businessUnit) || !this.gridCanEdit || this.domain.isGtMasterRecReadOnly) {
                if (e.rowType == 'data' && e.column.dataField == 'pmType') {
                    e.component.columnOption("pmType", "allowEditing", false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'VNumber') {
                    e.component.columnOption("VNumber", "allowEditing", false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'commRefNum') {
                    e.component.columnOption("commRefNum", "allowEditing", false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'maintainedIntOrExt') {
                    e.component.columnOption("maintainedIntOrExt", "allowEditing", false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'certificateNum') {
                    e.component.columnOption("certificateNum", "allowEditing", false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'lastPmDate') {
                    e.component.columnOption("lastPmDate", "allowEditing", false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'pmDueDate') {
                    e.component.columnOption("pmDueDate", "allowEditing", false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'intervalType') {
                    e.component.columnOption("intervalType", "allowEditing", false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'intervalsQtyToDate') {
                    e.component.columnOption("intervalsQtyToDate", "allowEditing", false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'pmLastIntervalCompleted') {
                    e.component.columnOption("pmLastIntervalCompleted", "allowEditing", false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'pmIntervalFrequency') {
                    e.component.columnOption("pmIntervalFrequency", "allowEditing", false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'pmIntervalsDue') {
                    e.component.columnOption("pmIntervalsDue", "allowEditing", false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'pmFrequency') {
                    e.component.columnOption("pmFrequency", "allowEditing", false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'pmCalUses') {
                    e.component.columnOption("pmCalUses", "allowEditing", false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'pmTotalNumUses') {
                    e.component.columnOption("pmTotalNumUses", "allowEditing", false);
                }
            } else {
                if (e.rowType == 'data' && e.column.dataField == 'pmType') {
                    e.component.columnOption("pmType", "allowEditing", true);
                }
                if (e.rowType == 'data' && e.column.dataField == 'VNumber') {
                    e.component.columnOption("VNumber", "allowEditing", true);
                }
                if (e.rowType == 'data' && e.column.dataField == 'commRefNum') {
                    e.component.columnOption("commRefNum", "allowEditing", true);
                }
                if (e.rowType == 'data' && e.column.dataField == 'maintainedIntOrExt') {
                    e.component.columnOption("maintainedIntOrExt", "allowEditing", true);
                }
                if (e.rowType == 'data' && e.column.dataField == 'certificateNum') {
                    e.component.columnOption("certificateNum", "allowEditing", true);
                }
                if (e.rowType == 'data' && e.column.dataField == 'lastPmDate') {
                    e.component.columnOption("lastPmDate", "allowEditing", true);
                    e.component.columnOption("lastPmDate", "dataType", "date");
                }
                if (e.rowType == 'data' && e.column.dataField == 'pmDueDate') {
                    e.component.columnOption("pmDueDate", "dataType", "date");
                    e.component.columnOption("pmDueDate", "allowEditing", self.domain.gtType.lockCalDueMaint == 'F');
                }
                if (e.rowType == 'data' && e.column.dataField == 'intervalType') {
                    e.component.columnOption("intervalType", "allowEditing", e.data.pmType == 'Interval' ? true : false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'intervalsQtyToDate') {
                    e.component.columnOption("intervalsQtyToDate", "allowEditing", e.data.pmType == 'Interval' ? true : false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'pmLastIntervalCompleted') {
                    e.component.columnOption("pmLastIntervalCompleted", "allowEditing", e.data.pmType == 'Interval' ? true : false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'pmIntervalFrequency') {
                    e.component.columnOption("pmIntervalFrequency", "allowEditing", e.data.pmType == 'Interval' ? true : false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'pmIntervalsDue') {
                    e.component.columnOption("pmIntervalsDue", "allowEditing", false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'pmFrequency') {
                    e.component.columnOption("pmFrequency", "allowEditing", e.data.pmType == 'Uses' ? true : false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'pmCalUses') {
                    e.component.columnOption("pmCalUses", "allowEditing", e.data.pmType == 'Uses' ? true : false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'pmTotalNumUses') {
                    e.component.columnOption("pmTotalNumUses", "allowEditing", e.data.pmType == 'Uses' ? true : false);
                }
            }

            // if (self.preventiveMaintenanceDataEdited == true) {
            //     self.currentSelectedRecordCopy = angular.copy(e.data);
            // } else {
            //     e.cancel = true;
            // }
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
                                    options.setValue(e.value ? e.value.toUpperCase() : null);
                                    self.dataModified();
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
                    // col.validationRules = [
                    //     {
                    //         "type":    "required",
                    //         "message": self.vari[0].ENTER_VALID_SUPPLIER
                    //     },
                    // ];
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
                                    options.setValue(e.value ? e.value.toUpperCase() : null);
                                    self.dataModified();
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
                    // col.validationRules = [
                    //     {
                    //         "type":    "required",
                    //         "message": self.vari[0].ENTER_VALID_PROCEDURE
                    //     },
                    // ];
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
                if (col.dataField === 'intervalType') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.intervalTypeList
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'intervalType',
                        "displayExpr": 'intervalType'
                    };
                    col.cellTemplate = (container, options) => {
                        container.append(options.data.intervalType ? options.data.intervalType : '');
                        if (options.data.pmType != 'Interval') {
                            container.addClass('tip-light-gray-background');
                        }
                    };
                }
                if (col.dataField === 'pmFrequency') {
                    col.cellTemplate = (container, options) => {
                        container.append(options.data.pmFrequency ? options.data.pmFrequency : '');
                        if (options.data.pmType != 'Uses') {
                            container.addClass('tip-light-gray-background');
                        }
                    };
                }
                if (col.dataField === 'pmCalUses') {
                    col.cellTemplate = (container, options) => {
                        container.append(options.data.pmCalUses ? options.data.pmCalUses : '');
                        if (options.data.pmType != 'Uses') {
                            container.addClass('tip-light-gray-background');
                        }
                    };
                }
                if (col.dataField === 'pmTotalNumUses') {
                    col.cellTemplate = (container, options) => {
                        container.append(options.data.pmTotalNumUses ? options.data.pmTotalNumUses : '');
                        if (options.data.pmType != 'Uses') {
                            container.addClass('tip-light-gray-background');
                        }
                    };
                }
                if (col.dataField === 'intervalsQtyToDate') {
                    col.cellTemplate = (container, options) => {
                        container.append(options.data.intervalsQtyToDate ? options.data.intervalsQtyToDate : '');
                        if (options.data.pmType != 'Interval') {
                            container.addClass('tip-light-gray-background');
                        }
                    };
                }
                if (col.dataField === 'pmLastIntervalCompleted') {
                    col.cellTemplate = (container, options) => {
                        container.append(options.data.pmLastIntervalCompleted ? options.data.pmLastIntervalCompleted : '');
                        if (options.data.pmType != 'Interval') {
                            container.addClass('tip-light-gray-background');
                        }
                    };
                }
                if (col.dataField === 'pmIntervalFrequency') {
                    col.cellTemplate = (container, options) => {
                        container.append(options.data.pmIntervalFrequency ? options.data.pmIntervalFrequency : '');
                        if (options.data.pmType != 'Interval') {
                            container.addClass('tip-light-gray-background');
                        }
                    };
                }
                if (col.dataField === 'pmIntervalsDue') {
                    col.cellTemplate = (container, options) => {
                        container.append(options.data.pmIntervalsDue ? options.data.pmIntervalsDue : '');
                        if (options.data.pmType != 'Interval') {
                            container.addClass('tip-light-gray-background');
                        }
                    };
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.dataField == "pmType") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.pmType = args.value;
                    self.dataModified();
                };
            // } else if (e.dataField == "VNumber") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         e.row.data.VNumber = args.value;
            //         self.dataModified();
            //     };
            // } else if (e.dataField == "commRefNum") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         e.row.data.commRefNum = args.value;
            //         self.dataModified();
            //     };
            } else if (e.dataField == "maintainedIntOrExt") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.maintainedIntOrExt = args.value;
                    self.dataModified();
                };
            } else if (e.dataField == "certificateNum") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.certificateNum = args.value;
                    self.dataModified();
                };
            } else if (e.dataField == "lastPmDate") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.lastPmDate = args.value;
                    self.dataModified();
                };
            } else if (e.dataField == "pmDueDate") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.pmDueDate = args.value;
                    self.dataModified();
                };
            } else if (e.dataField == "pmFrequency") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.pmFrequency = args.value;
                    self.dataModified();
                };
            } else if (e.dataField == "intervalType") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.intervalType = args.value;
                    self.dataModified();
                };
            } else if (e.dataField == "intervalsQtyToDate") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.intervalsQtyToDate = args.value;
                    e.row.data.pmIntervalsDue = args.value + e.row.data.pmIntervalFrequency;
                    self.dataModified();
                };
            } else if (e.dataField == "pmLastIntervalCompleted") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.pmLastIntervalCompleted = args.value;
                    self.dataModified();
                };
            } else if (e.dataField == "pmIntervalFrequency") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.pmIntervalFrequency = args.value;
                    e.row.data.pmIntervalsDue = args.value + e.row.data.intervalsQtyToDate;
                    self.dataModified();
                };
            } else if (e.dataField == "pmIntervalsDue") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.pmIntervalsDue = e.row.data.pmIntervalFrequency;
                    self.dataModified();
                };
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.preventiveMaintenanceGridContainer, self.preventiveMaintenanceGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.preventiveMaintenanceGridContainer, self.preventiveMaintenanceGridGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    allowEditBasedOnCondition() {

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
                // "cssClass":     'readonly',
                "allowEditing": true,
                "dataType":     'number',
                "caption":      lang.USES_FREQUENCY
            },
            {
                "alignment":    'center',
                "dataField":    'pmCalUses',
                // "cssClass":     'readonly',
                "allowEditing": true,
                "dataType":     'number',
                "caption":      lang.USES_SINCE_LAST_PM
            },

            {
                "alignment":    'center',
                "dataField":    'pmTotalNumUses',
                // "cssClass":     'readonly',
                "allowEditing": true,
                "dataType":     'number',
                "caption":      lang.TOTAL_PM_USES_TO_DATE
            },
            {
                "alignment":    'center',
                "dataField":    'intervalType',
                // "cssClass":     'readonly',
                "allowEditing": true,
                "caption":      lang.INTERVAL_TYPE
            },
            {
                "alignment":    'center',
                "dataField":    'intervalsQtyToDate',
                // "cssClass":     'readonly',
                "allowEditing": true,
                "dataType":     'number',
                "caption":      lang.CURRENT_INTERVAL
            },
            {
                "alignment":    'center',
                "dataField":    'pmLastIntervalCompleted',
                // "cssClass":     'readonly',
                "allowEditing": true,
                "dataType":     'number',
                "caption":      lang.LAST_INTERVAL_COMPLETED
            },
            {
                "alignment":    'center',
                "dataField":    'pmIntervalFrequency',
                // "cssClass":     'readonly',
                "allowEditing": true,
                "dataType":     'number',
                "caption":      lang.INTERVAL_FREQUENCY
            },
            {
                "alignment":    'center',
                "dataField":    'pmIntervalsDue',
                // "cssClass":     'readonly',
                "allowEditing": false,
                "dataType":     'number',
                "caption":      lang.INTERVAL_DUE
            }

        ];
        return columns;
    }

    getIntervalTypes() {
        $log.info( 'queryData' );
        let params = {
            "status":       "A",
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.listIntervalType( params )
            .then( data => {
                data = data.data;
                $log.info( 'listIntervalType: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#gtMasterPreventiveMaintenanceWarningModal').modal('show');
                } else {
                    this.intervalTypeList = data.gtIntervalList;
                    this.intervalTypeList.sort((a, b) => (a.intervalType > b.intervalType) ? 1 : -1);
                }
            } );
    }

    maintenanceDetailCallback(newInterval) {
        this.getMasterPreventiveMaintenance();
        // this.currentSelectedRecord.intervalsQtyToDate = newInterval;
    }

    addPreventiveMaintenance() {
        this.preventiveMaintenanceNewRecord = true;
        this.dataModified();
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
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = params;
        this.currentSelectedRecordCopy = angular.copy(params);
        this.updateGridRow();
        this.timeout(() => {
            this.currentRecordIndex = getGridInstance(this.preventiveMaintenanceGridContainer).getRowIndexByKey(params);
        }, 0);
    }

    rowCancelChanges() {
        let dataGrid = getGridInstance(this.preventiveMaintenanceGridContainer);
        this.currentRecordIndex = dataGrid.getRowIndexByKey(this.currentSelectedRecord);
        let index = this.preventiveMaintenanceListGridData.indexOf(this.currentSelectedRecord);
        if (this.preventiveMaintenanceNewRecord == true) {
            this.preventiveMaintenanceListGridData.splice(index, 1);
            if (this.preventiveMaintenanceListGridData.length > 0) {
                if (this.currentRecordIndex > 0) {
                    this.currentRecordIndex--;
                }
                this.currentSelectedRecord = dataGrid.getKeyByRowIndex(this.currentRecordIndex);
                this.currentSelectedRecordCopy = angular.copy(this.currentSelectedRecord);
                dataGrid.selectRows(this.currentSelectedRecord, false);
            }
        } else {
            this.currentSelectedRecord = angular.copy(this.currentSelectedRecordCopy);
            this.preventiveMaintenanceListGridData[index] = this.currentSelectedRecord;
        }
        this.preventiveMaintenanceDataEdited = false;
        this.preventiveMaintenanceNewRecord = false;
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.toolNum) {
            super.unlockGtMaster(this.domain.currentSelectedRecord.toolNum);
        }
    }

    modelClickYes() {
        this.deletePreventiveMaintenance();
    }

    deleteTestStationData() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#yesNoPreventiveMaintenanceWarningModal').modal('show');
    }

    deletePreventiveMaintenance() {
        let params = {
            "toolNum":      this.domain.currentSelectedRecord.toolNum,
            "businessUnit": this.currentSelectedRecord.businessUnit,
            "pmType":       this.currentSelectedRecord.pmType,
            "gtPmSn":       this.currentSelectedRecord.gtPmSn,
            "isDeleted":    true,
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
                this.currentSelectedRecordCopy = angular.copy(this.currentSelectedRecord);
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
        if (!this.preventiveMaintenanceNewRecord && this.preventiveMaintenanceListGridData.length > 0) {
            this.gridDataCopyBeforeInserting = angular.copy(this.preventiveMaintenanceListGridData);
        }
        let data = this.currentSelectedRecord;
        let exists = false;
        if (data.pmType) {
            if (this.gridDataCopyBeforeInserting) {
                this.gridDataCopyBeforeInserting.forEach(gridData => {
                    exists |= this.isDuplicatePM(gridData, data);
                });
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
                    this.currentSelectedRecordCopy = angular.copy(this.currentSelectedRecord);
                    if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.toolNum) {
                        super.unlockGtMaster(this.domain.currentSelectedRecord.toolNum);
                    }
                    getGridInstance(this.preventiveMaintenanceGridContainer).refresh();
                }
            });
        }
    }

    isDuplicatePM(gridData, data) {
        return gridData.pmType
            && gridData.pmType == data.pmType
            && gridData.intervalType == data.intervalType
            && gridData.commRefNum == data.commRefNum
            && gridData.maintainedIntOrExt == data.maintainedIntOrExt
            && gridData.gtPreventMaintenancePk != data.gtPreventMaintenancePk;
    }

    openSupplierFindForm () {
        if (this.gridCanEdit) {
            this.findFormLoaded.supplierFindForm = true;
            this.timeout(() => {
                angular.element( '#supplierQuery' ).modal( 'show' );
                openSupplierFindForm( this );
            }, 0);
        }
    }

    supplierFindFormGridClickOK ( selectedRow ) {
        angular.element( '#supplierQuery' ).modal( 'hide' );
        this.currentSelectedRecord.VNumber = selectedRow.supplierNumber;
        this.dataModified();
    }

    validateSupplierAndGetSiteCodes() {
        //Do nothing
    }

    showMaintenanceDetails(controller) {
        this.findFormLoaded.maintenanceDetails = true;
        this.timeout(() => {
            openMaintenanceDetails(controller, controller.currentSelectedRecord, true);
        }, 0);
    }

    openProcedureCodeFindForm() {
        if (this.gridCanEdit) {
            this.findFormLoaded.procedureCodeFindForm = true;
            this.timeout(() => {
                angular.element('#ProcedureCodeQuery').modal('show');
                openProcedureCodeFindForm(this);
            }, 0);
        }
    }

    procedureCodeFindFormGridClickOK(selectedRow) {
        angular.element('#ProcedureCodeQuery').modal('hide');
        this.currentSelectedRecord.commRefNum = selectedRow[0].commRefNum;
        this.dataModified();
    }

    getCurrentDate() {
        let currentDate = new Date();
        currentDate = this.dateToFrmtDate(currentDate);
        return currentDate;
    }

    dataModified () {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.toolNum) {
            this.preventiveMaintenanceDataEdited = true;
            super.lockGtMaster(this.domain.currentSelectedRecord.toolNum);
        }
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        if (this.domain.currentSelectedRecord) {
            switch (eventType) {
                case "stateChange":
                    if (event) {
                        if (this.preventiveMaintenanceDataEdited && this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.toolNum) {
                            this.goingToStateWithoutSaving = super.getGoingToState();
                            event.preventDefault();
                            doLogout = false;
                            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                            angular.element('#gtMasterPreventiveMaintenanceWarningModal').modal('show');
                            break;
                        }
                    }
                    super.cleanup();
                    $log.info("goingtostate=", super.getGoingToState());
                    // this.saveData();
                    this.checkNotGoingToLockedState();
                    doLogout = false;
                    break;
                case "tip:download":
                    doLogout = false;
                    break;
                case "unloadHandler": {
                    super.cleanup("unloadHandler");
                    break;
                }
                case "tip:logout":
                    $log.info("unloadHandler");
                    super.cleanup();
                    if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.toolNum) {
                        this.saveGtMasterDataToDb(true);
                        super.unlockGtMaster(this.domain.currentSelectedRecord.toolNum);
                        this.notificationService.unsubscribe("GT" + this.domain.currentSelectedRecord.toolNum + this.userData.businessUnit, this);
                    }
                    doLogout = false;
                    break;
            }
        }
        return doLogout;
    }
}

export default GTMasterPreventiveMaintenanceController;
