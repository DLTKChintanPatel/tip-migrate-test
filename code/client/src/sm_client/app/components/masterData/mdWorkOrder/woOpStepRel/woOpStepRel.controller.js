// LINT_TAG 5DD53B18AA08FF9F20C85727A6658C25D3C65D93F747ABB8322531F56DDBD66F
'use strict';
import $log from 'hlog';
//import MDWorkOrderController from '../mdWorkOrder.controller';
import MasterDataController from '../../masterData.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';
import { openDepartmentFindForm } from '../../../common/departmentFindForm/departmentFindForm.controller';
import { openWorkCenterFindForm } from '../../../common/workCenterFind/workCenterFind.controller';
import { openProcessCodeFindForm } from '../../../common/processCodeFindForm/processCodeFindForm.controller';
import { openAssetNumberFindForm } from '../../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { openSkillLevelFindForm } from '../../../common/skillLevelFindForm/skillLevelFindForm.controller';
import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../attachmentBar/attachmentBar';

class WOOpStepRelController extends MasterDataController {
    constructor(woOpStepRelService, dataService, $state, mdworkorderdomain, $stateParams, $q, $scope, $location, $timeout, $compile) {
        super('woOpStepRel', dataService, mdworkorderdomain, woOpStepRelService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location = $location;
        this.$compile = $compile;
        this.fromState = $stateParams.fromState;
        this.userData = dataService.getUser().getUserData();
        this.domain = mdworkorderdomain;
        this.woOpStepRelService = woOpStepRelService;
        this.vari = this.dataService.returnLanguage();
        this.parentScope = $scope.$parent.$parent.vm;
        this.isScreenReadOnly = true;
        this.viewOnly = false;
        this.findFormLoaded = {};

        if (this.domain.selectedListRow && this.domain.selectedListRow.workOrderStatus != 'CMP'
                && this.domain.selectedListRow.manufacturingPlanRequired != 'T'
                && !this.checkWorkOrderCancelled(this.domain.selectedListRow)) {
            this.isScreenReadOnly = false;
        }

        if (this.domain.selectedListRow && this.domain.selectedListRow.businessUnit != this.userData.businessUnit) {
            this.viewOnly = true;
        }

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        var self = this;
        $scope.$on('WO_RECORD_CHANGED', function (event, arg) {
            self.activate();
        });

        // $scope.$on('ROUTING_CHANGED', function(event,arg){
        //     self.opStepListGridData = self.domain.routingData.operationSteps;
        //     if(self.opStepListGridData.length > 0){
        //         self.selectedStepIndex = 0;
        //         self.selectedStep = self.opStepListGridData[self.selectedStepIndex];
        //         let dataGrid = getGridInstance( self.workOrderStepGridContainer );
        //         dataGrid.selectRows(self.selectedStep, false );
        //     }
        // });

        // $scope.$on('$stateChangeStart', function(event, toState, toParams, fromState, fromParams){
        //     if(self.domain.recordEdited){
        //         event.preventDefault();
        //         self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
        //         angular.element('#generalRoutingOpWarningModal').modal('show');
        //     }
        //  })

        // var self = this;
        // if (this.vari) {
        //     this.gridListConfig = this.getListGridConfigs(this);
        // } else {
        //     $scope.$on('LANGUAGE_READY', function () {
        //         self.vari = self.dataService.returnLanguage();
        //         self.gridListConfig = self.getListGridConfigs(self);
        //     });
        // }

        this.stepOrderAttachSettings = {
            "isViewOnly":          this.domain.screenIsViewOnly || this.viewOnly,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars(this.stepOrderAttachSettings);
        this.domain.allAttachmentBarSettings = [ this.stepOrderAttachSettings ];

        $scope.$on('$stateChangeStart', function(event) {
            if (self.domain.recordEdited) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#generalRoutingOpWarningModal').modal('show');
            }
        });

        $scope.$on('tip:logout', () => {
            $log.info("woOpStepRel tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        this.activate();
    }

    activate() {
        if (this.domain.selectedListRow) {
            this.auditTrailRouteRev = this.domain.selectedListRow.routeRev;
            this.maxRouteRev = this.domain.selectedListRow.routeRev;
        } else {
            this.auditTrailRouteRev = '';
            this.maxRouteRev = '';
        }
        this.woOpStepRelGridCanEdit = this.gridCanEdit;
        this.workOrderStepGridContainer = this.enums.WO_OPERATION_STEP_GRID_CONTAINER;
        this.workOrderStepGridGenericName = this.enums.WO_OPERATION_STEP_GRID_GENERIC_NAME;
        this.operationCodes = [];
        this.getOperationCodes().then(data=>{
            if (!this.gridListConfig) {
                this.gridListConfig = this.getListGridConfigs();
            } else {
                let datagrid = getGridInstance(this.workOrderStepGridContainer);
                let columns = [
                    'stepOrder',
                    'stepOrderDesc',
                    'stepOrderSub',
                    'operationCode',
                    'deptCode',
                    'workCenter',
                    'reworkStep',
                    'reworkType',
                    'operationHours',
                    'altOperation',
                    'priorityOverrideType',
                    'processCode',
                    'toolNum',
                    'skillLevel',
                    'mfgPercentageCmplt'
                ];
                datagrid.beginUpdate();
                for (let column of columns) {
                    datagrid.columnOption(column, 'allowEditing', this.domain.selectedListRow.planNumber == 0);
                    datagrid.columnOption(column, 'cssClass', this.domain.selectedListRow.planNumber != 0 ? 'readonly' : null);
                }
                datagrid.endUpdate();
            }
        });
        if (this.userData.businessUnitObj.allowEditRouteFromHost == "F") {
            this.allowEditRouteFromHost = false;
        } else {
            this.allowEditRouteFromHost = true;
        }
        this.opStepListGridData = [];
        this.getRouteCodeData();
        this.opRecordedEdited = false;
        this.opNewRecord = false;
        this.newRec = 0;
        this.continueModel = [];

        this.updatedOpSteps = [];
    }

    addStepRelation() {
        var self = this;
        this.domain.recordEdited = true;
        this.opRecordedEdited = true;
        this.opNewRecord = true;
        //gridAddRow(this.workOrderStepGridContainer);
        let params = {
            "stepOrderSub":           1,
            //routeNumber: self.domain.routingData.routeCode.routeNumber,
            "altOperation":           "N",
            "launchExternalType":     "N",
            //routingSequenceId: self.domain.routingData.routeCode.routingSequenceId,
            "opControlInspection":    'F',
            "opControlManufacturing": 'F',
            "opControlOsp":           'F',
            "fromHost":               'F',
            "workOrder":              this.domain.selectedListRow.workOrder,
            "reworkStep":             'F',
            "businessUnit":           this.userData.businessUnit,
            "hostItemId":             0,
            "RStatus":                'A',
            "stepOrderAttachmentGrp": 0,
            "stepOrderMtsn":          0,
            "text":                   "",
            "textEdited":             false,
            "planApprovalStatus":     "APPROVED",
            "mfgPercentageCmplt":     0
        };
        this.selectedStepIndex = this.selectedStepIndex != null ? this.selectedStepIndex + 1 : this.opStepListGridData.length;
        if (this.selectedStepIndex > this.opStepListGridData.length) {
            this.selectedStepIndex = this.opStepListGridData.length;
        }
        this.opStepListGridData.splice(this.selectedStepIndex, 0, params);
        this.selectedStep = params;
        this.newRec = this.selectedStepIndex;
        this.operationNotes = "";
        this.stepOrderAttachSettings.attachmentGrp = 0;
        let dataGrid = getGridInstance(this.workOrderStepGridContainer);
        dataGrid.selectRowsByIndexes(this.selectedStepIndex);
    }

    RowValidation(data) {
        let response = true;
        if (data.stepOrder) {
            if (data.operationCode) {
                var duplicate = 0;
                for (var i = 0; i < this.opStepListGridData.length; i++) {
                    if (this.opStepListGridData[i].stepOrder == data.stepOrder &&
                        this.opStepListGridData[i].stepOrderSub == data.stepOrderSub) {
                        duplicate++;
                    }
                }
                if (duplicate > 1) {
                    response = false;
                    this.warningMessage = this.vari[0].DUPLICATE_ROUTING_STEP;
                    angular.element('#generalRoutingOpWarningModal').modal('show');
                }
            } else {
                response = false;
                this.warningMessage = this.vari[0].BLANK_OPERATION_CODE;
                angular.element('#generalRoutingOpWarningModal').modal('show');
            }
        } else {
            response = false;
            this.warningMessage = this.vari[0].BLANK_STEP_ORDER;
            angular.element('#generalRoutingOpWarningModal').modal('show');
        }

        if (data.opControlInspection == "T" && data.launchExternalType != "I") {
            if (data.opControlInspection == "T" && data.launchExternalType != "S") {
                response = false;
                this.warningMessage = this.vari[0].OPERATION_CODE_INSPECTION;
                angular.element('#generalRoutingOpWarningModal').modal('show');
            }
        }

        if (data.opControlInspection != "T" && data.launchExternalType != "N" && data.launchExternalType != "P") {
            response = false;
            this.warningMessage = this.vari[0].OPERATION_CODE_NOT_INSPECTION;
            angular.element('#generalRoutingOpWarningModal').modal('show');
        }

        return response;
    }

    saveStepRelation() {
        if (this.RowValidation(this.selectedStep) == true) {
            saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                this.timeout(() => {
                    this.newRec = this.selectedStepIndex;

                    //needed for only sending over edited records moving record edited and new rec checks to this method
                    this.updateSaveStepsList(this.selectedStep);
                }, 0);
            });
        }
    }

    updateSaveStepsList(selectedStep) {
        if (this.opNewRecord) {
            this.updatedOpSteps.push(angular.copy(selectedStep));
        } else {
            let recordAdded = false;
            for (var i = 0; i < this.updatedOpSteps.length; i++) {
                if (this.updatedOpSteps[i].groupId == selectedStep.groupId) {
                    this.updatedOpSteps[i] = angular.copy(selectedStep);
                    recordAdded = true;
                    break;
                }
            }
            if (recordAdded == false) {
                this.updatedOpSteps.push(angular.copy(selectedStep));
            }
        }

        this.opRecordedEdited = false;
        this.opNewRecord = false;
    }

    rowCancelChanges() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.timeout(() => {
                if (this.opNewRecord == true) {
                    this.opStepListGridData.splice(this.selectedStepIndex, 1);
                    if (this.opStepListGridData.length > 0) {
                        if (this.selectedStepIndex == 0) {
                            this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
                        } else {
                            this.selectedStepIndex--;
                            this.newRec = this.selectedStepIndex;
                            this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
                        }
                        let dataGrid = getGridInstance(this.workOrderStepGridContainer);
                        dataGrid.selectRows(this.selectedStep, false);
                        this.getOperationNotesData(this.selectedStep);
                    } else {
                        this.stepOrderAttachSettings.attachmentGrp = 0;
                        this.operationNotes = "";
                    }
                } else {
                    this.selectedStep = this.selectedStepCopy;
                    this.opStepListGridData[this.selectedStepIndex] = this.selectedStepCopy;
                    this.getOperationNotesData(this.selectedStep);
                }

                this.opRecordedEdited = false;
                this.opNewRecord = false;
            }, 0);
        });
    }

    deleteStepRelation() {
        this.domain.recordEdited = true;
        this.selectedStep.RStatus = 'I';
        this.updateSaveStepsList(this.selectedStep);
        this.opStepListGridData.splice(this.selectedStepIndex, 1);
        if (this.opStepListGridData.length > 0) {
            if (this.selectedStepIndex == 0) {
                this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
            } else {
                this.selectedStepIndex--;
                this.newRec = this.selectedStepIndex;
                this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
            }
            let dataGrid = getGridInstance(this.workOrderStepGridContainer);
            dataGrid.selectRows(this.selectedStep, false);
        }
    }

    applyRequest() {
        this.warningMessage = this.vari[0].APPLY_SESSION_CHANGES;
        this.continueModel = this.applyStepRelation;
        angular.element('#yesRoutingOpWarningModal').modal('show');
    }

    applyStepRelation() {
        var allowSave = true;
        for (var i = 0; i < this.opStepListGridData.length; i++) {
            if (this.RowValidation(this.opStepListGridData[i]) == false) {
                allowSave = false;
            }
        }

        if (allowSave == true) {
            let params = {
                "businessUnit":         this.userData.businessUnit,
                "isNew":                false,
                "workOrderRecord":      this.convertDatesForServer(this.domain.selectedListRow),
                "woOperationStepsList": this.updatedOpSteps,
                //skip adding a template
                "skipSpecificRouting":  true,
            };
            this.dataService.saveOrUpdateWorkOrderData(params)
                .then(data => {
                    $log.info('operationList: ', data);
                    if (data.data.message) {
                        this.warningMessage = data.data.message;
                        angular.element('#generalRoutingOpWarningModal').modal('show');
                    } else {
                        if (this.domain.newRecord == true) {
                            this.domain.currentGridResults.push(data.data.workOrder);

                            this.domain.currentWoRecordIndex = (this.domain.currentGridResults.length - 1);
                        } else {
                            this.domain.currentGridResults[this.domain.currentWoRecordIndex] = data.data.workOrder;
                        }
                        if (this.domain.selectedListRow == null) {
                            this.domain.selectedListRow = {};
                        }
                        if (data.data.workOrder == null) {
                            data.data.workOrder = {};
                        }
                        this.domain.selectedListRow = {
                            ...this.domain.selectedListRow,
                            ...data.data.workOrder
                        };
                        this.convertDates(this.domain.selectedListRow);
                        this.auditTrailRouteRev = this.domain.selectedListRow.routeRev;
                        this.maxRouteRev = this.domain.selectedListRow.routeRev;
                        this.opStepListGridData = data.data.woOperationStepsList;
                        this.domain.newRecord = false;
                        this.domain.recordEdited = false;

                        for (var j = 0; j < this.opStepListGridData.length; j++) {
                            if (this.selectedStep.stepOrder == this.opStepListGridData[j].stepOrder) {
                                this.selectedStepIndex = j;
                            }
                        }

                        this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
                        this.newRec = this.selectedStepIndex;
                        this.updatedOpSteps = [];
                    }
                });
        }
    }

    modelClickYes() {
        this.continueModel();
    }

    cancelRequest() {
        this.warningMessage = this.vari[0].CANCEL_SESSION_CHANGES;
        this.continueModel = this.cancelStepRelation;
        angular.element('#yesRoutingOpWarningModal').modal('show');
    }

    cancelStepRelation() {
        this.domain.recordEdited = false;
        this.opNewRecord = false;
        this.opRecordedEdited = false;
        this.opStepListGridData = [];
        this.activate();
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.woOpStepRelService.getListGridColumns(this.vari[0], this.domain.selectedListRow.planNumber);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": self.domain.active && !this.domain.screenIsViewOnly && this.canEditSteps() && !this.viewOnly,
        };
        //"allowUpdating": self.domain.active && !this.isScreenReadOnly,
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e, true);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && !self.newRec) {
                e.component.selectRowsByIndexes(0);
                self.selectedStepIndex = 0;
                self.selectedStep = self.opStepListGridData[self.selectedStepIndex];
            } else {
                e.component.selectRowsByIndexes(self.newRec);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.opRecordedEdited == false) {
                self.selectedStepIndex = self.opStepListGridData.indexOf(e.selectedRowsData[0]);
                self.selectedStep = self.opStepListGridData[self.selectedStepIndex];
                self.getOperationNotesData(self.opStepListGridData[self.selectedStepIndex]);
            } else {
                e.component.selectRowsByIndexes(self.selectedStepIndex);
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };

        gridConfig.onRowPrepared = (e) => {
            $log.info('onRowPrepared', e);
            if (e.key && e.key.fromHost == "T" && !this.allowEditRouteFromHost) {
                e.rowElement.addClass('disabled-row');
            }
        };

        gridConfig.onInitNewRow = (e) => {
            e.data.stepOrderSub = 1;
            //e.data.routingNumber = this.domain.routingData.routeCode.routingNumber;
            e.data.altOperation = "N";
            e.data.launchExternalType = "N";
            //e.data.routingSequenceId = this.domain.routingData.routeCode.routingSequenceId;
            e.data.opControlInspection = 'F';
            e.data.opControlManufacturing = 'F';
            e.data.opControlOsp = 'F';
            e.data.fromHost = 'F';
            e.data.mfgPercentageCmplt = 0;
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);

            // var keys = e.component.getSelectedRowKeys();
            // if (keys.length != 0) {
            //     self.newRec = self.opStepListGridData.indexOf(e.data);
            //     e.component.selectRowsByIndexes(self.newRec);
            // }
            var index = self.opStepListGridData.indexOf(e.data);
            if ((self.opRecordedEdited == true && e.key != self.selectedStep) || (e.key && e.key.fromHost == "T" && !this.allowEditRouteFromHost)) {
                e.cancel = true;
            }
        };

        gridConfig.onCellClick = (e) => {
            if (self.opRecordedEdited == false) {
                self.newRec = self.opStepListGridData.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRec);
            } else {
                e.cancel = true;
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns( columns );
            $.each(columns, function (index, col) {
                if (col.dataField === 'launchExternalType') {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'N', "value": 'N' },
                            { "key": 'I', "value": 'I' },
                            { "key": 'S', "value": 'S' },
                            { "key": 'P', "value": 'P' },
                        ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
                if (col.dataField === 'altOperation') {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'Y', "value": 'Y' },
                            { "key": 'N', "value": 'N' },
                        ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
                if (col.dataField === 'operationCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.operationCode) {
                            container.append(`${options.data.operationCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && !self.isScreenReadOnly && !(self.domain.active == false || self.domain.screenIsViewOnly == true || self.domain.selectedListRow.planNumber != 0)) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openOperationFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    /*col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.operationCode,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    if (!self.opRecordedEdited) {
                                        self.selectedStepCopy = angular.copy(self.selectedStep);
                                    }
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    options.data.operationCode = e.value ? e.value.toUpperCase() : '';
                                    self.fillRowOpCodeDesc(options.data);
                                    self.domain.recordEdited = true;
                                    self.opRecordedEdited = true;
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit && !self.isScreenReadOnly) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openOperationFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };*/
                }
                if (col.dataField === 'deptCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.deptCode) {
                            container.append(`${options.data.deptCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && !self.isScreenReadOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.departmentFind(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.deptCode,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    if (!self.opRecordedEdited) {
                                        self.selectedStepCopy = angular.copy(self.selectedStep);
                                    }
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    self.domain.recordEdited = true;
                                    self.opRecordedEdited = true;
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit && !self.isScreenReadOnly) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.departmentFind(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
                if (col.dataField === 'processCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.processCode) {
                            container.append(`${options.data.processCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && !self.isScreenReadOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openProcessCodeFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.processCode,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    if (!self.opRecordedEdited) {
                                        self.selectedStepCopy = angular.copy(self.selectedStep);
                                    }
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    self.domain.recordEdited = true;
                                    self.opRecordedEdited = true;
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit && !self.isScreenReadOnly) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openProcessCodeFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
                if (col.dataField === 'toolNum') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.toolNum) {
                            container.append(`${options.data.toolNum} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && !self.isScreenReadOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openAssetNumberFindFormModal(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.toolNum,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    if (!self.opRecordedEdited) {
                                        self.selectedStepCopy = angular.copy(self.selectedStep);
                                    }
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    self.domain.recordEdited = true;
                                    self.opRecordedEdited = true;
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit && !self.isScreenReadOnly) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openAssetNumberFindFormModal(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
                if (col.dataField === 'skillLevel') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.skillLevel) {
                            container.append(`${options.data.skillLevel} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && !self.isScreenReadOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openSkillLevelFindFormModal(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.skillLevel,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    if (!self.opRecordedEdited) {
                                        self.selectedStepCopy = angular.copy(self.selectedStep);
                                    }
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    self.domain.recordEdited = true;
                                    self.opRecordedEdited = true;
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit && !self.isScreenReadOnly) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openSkillLevelFindFormModal(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
                if (col.dataField === 'workCenter') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.workCenter) {
                            container.append(`${options.data.workCenter} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && !self.isScreenReadOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.workCenterFind(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.workCenter,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    if (!self.opRecordedEdited) {
                                        self.selectedStepCopy = angular.copy(self.selectedStep);
                                    }
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    self.domain.recordEdited = true;
                                    self.opRecordedEdited = true;
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit && !self.isScreenReadOnly) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.workCenterFind(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.row) {
                // if (e.dataField == "operationCode") {
            //     e.editorElement.addClass( "uppercase" );
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         if (!self.opRecordedEdited) {
            //             self.selectedStepCopy = angular.copy(self.selectedStep);
            //         }
            //         e.row.data.operationCode = args.value.toUpperCase();
            //         self.fillRowOpCodeDesc(e.row.data);
            //         self.domain.recordEdited = true;
            //         self.opRecordedEdited = true;
            //     };
            // } else if (e.dataField == "skillLevel") {
            //     e.editorElement.addClass( "uppercase" );
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         if (!self.opRecordedEdited) {
            //             self.selectedStepCopy = angular.copy(self.selectedStep);
            //         }
            //         e.row.data.skillLevel = args.value.toUpperCase();
            //         self.domain.recordEdited = true;
            //         self.opRecordedEdited = true;
            //     };
            // } else if (e.dataField == "toolNum") {
            //     e.editorElement.addClass( "uppercase" );
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         if (!self.opRecordedEdited) {
            //             self.selectedStepCopy = angular.copy(self.selectedStep);
            //         }
            //         e.row.data.toolNum = args.value.toUpperCase();
            //         self.domain.recordEdited = true;
            //         self.opRecordedEdited = true;
            //     };
            // } else if (e.dataField == "processCode") {
            //     e.editorElement.addClass( "uppercase" );
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         if (!self.opRecordedEdited) {
            //             self.selectedStepCopy = angular.copy(self.selectedStep);
            //         }
            //         e.row.data.processCode = args.value.toUpperCase();
            //         self.domain.recordEdited = true;
            //         self.opRecordedEdited = true;
            //     };
                if (e.dataField == "priorityOverrideType") {
                    e.editorElement.addClass( "uppercase" );
                    e.editorOptions.onValueChanged = function (args) {
                        $log.info('onValueChanged', args);
                        if (!self.opRecordedEdited) {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.row.data.priorityOverrideType = args.value.toUpperCase();
                        self.domain.recordEdited = true;
                        self.opRecordedEdited = true;
                    };
                } else if (e.dataField == "altOperation") {
                    e.editorElement.addClass( "uppercase" );
                    e.editorOptions.onValueChanged = function (args) {
                        $log.info('onValueChanged', args);
                        if (!self.opRecordedEdited) {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.row.data.altOperation = args.value.toUpperCase();
                        self.domain.recordEdited = true;
                        self.opRecordedEdited = true;
                    };
                } else if (e.dataField == "operationHours") {
                    e.editorElement.addClass( "uppercase" );
                    e.editorOptions.onValueChanged = function (args) {
                        $log.info('onValueChanged', args);
                        if (!self.opRecordedEdited) {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.row.data.operationHours = args.value;
                        self.domain.recordEdited = true;
                        self.opRecordedEdited = true;
                    };
                } else if (e.dataField == "reworkType") {
                    e.editorElement.addClass( "uppercase" );
                    e.editorOptions.onValueChanged = function (args) {
                        $log.info('onValueChanged', args);
                        if (!self.opRecordedEdited) {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.row.data.reworkType = args.value.toUpperCase();
                        self.domain.recordEdited = true;
                        self.opRecordedEdited = true;
                    };
                } else if (e.dataField == "reworkStep") {
                    e.editorElement.addClass( "uppercase" );
                    e.editorOptions.onValueChanged = function (args) {
                        $log.info('onValueChanged', args);
                        if (!self.opRecordedEdited) {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.row.data.reworkStep = args.value.toUpperCase();
                        self.domain.recordEdited = true;
                        self.opRecordedEdited = true;
                    };
                    // } else if (e.dataField == "workCenter") {
                    //     e.editorElement.addClass( "uppercase" );
                    //     e.editorOptions.onValueChanged = function (args) {
                    //         $log.info('onValueChanged', args);
                    //         if (!self.opRecordedEdited) {
                    //             self.selectedStepCopy = angular.copy(self.selectedStep);
                    //         }
                    //         e.row.data.workCenter = args.value.toUpperCase();
                    //         self.domain.recordEdited = true;
                    //         self.opRecordedEdited = true;
                    //     };
                    // } else if (e.dataField == "deptCode") {
                    //     e.editorElement.addClass( "uppercase" );
                    //     e.editorOptions.onValueChanged = function (args) {
                    //         $log.info('onValueChanged', args);
                    //         if (!self.opRecordedEdited) {
                    //             self.selectedStepCopy = angular.copy(self.selectedStep);
                    //         }
                    //         e.row.data.deptCode = args.value.toUpperCase();
                    //         self.domain.recordEdited = true;
                    //         self.opRecordedEdited = true;
                    //     };
                } else if (e.dataField == "opControlOsp") {
                    e.editorElement.addClass( "uppercase" );
                    e.editorOptions.onValueChanged = function (args) {
                        $log.info('onValueChanged', args);
                        if (!self.opRecordedEdited) {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.row.data.opControlOsp = args.value.toUpperCase();
                        self.domain.recordEdited = true;
                        self.opRecordedEdited = true;
                    };
                } else if (e.dataField == "opControlManufacturing") {
                    e.editorElement.addClass( "uppercase" );
                    e.editorOptions.onValueChanged = function (args) {
                        $log.info('onValueChanged', args);
                        if (!self.opRecordedEdited) {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.row.data.opControlManufacturing = args.value.toUpperCase();
                        self.domain.recordEdited = true;
                        self.opRecordedEdited = true;
                    };
                } else if (e.dataField == "opControlInspection") {
                    e.editorElement.addClass( "uppercase" );
                    e.editorOptions.onValueChanged = function (args) {
                        $log.info('onValueChanged', args);
                        if (!self.opRecordedEdited) {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.row.data.opControlInspection = args.value.toUpperCase();
                        self.domain.recordEdited = true;
                        self.opRecordedEdited = true;
                    };
                } else if (e.dataField == "qtyMfg") {
                    e.editorOptions.onValueChanged = function (args) {
                        $log.info('onValueChanged', args);
                        if (!self.opRecordedEdited) {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.row.data.qtyMfg = args.value;
                        self.domain.recordEdited = true;
                        self.opRecordedEdited = true;
                    };
                } else if (e.dataField == "qtyNcr") {
                    e.editorOptions.onValueChanged = function (args) {
                        $log.info('onValueChanged', args);
                        if (!self.opRecordedEdited) {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.row.data.qtyNcr = args.value;
                        self.domain.recordEdited = true;
                        self.opRecordedEdited = true;
                    };
                } else if (e.dataField == "qtyScrap") {
                    e.editorOptions.onValueChanged = function (args) {
                        $log.info('onValueChanged', args);
                        if (!self.opRecordedEdited) {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.row.data.qtyScrap = args.value;
                        self.domain.recordEdited = true;
                        self.opRecordedEdited = true;
                    };
                } else if (e.dataField == "qtyAccepted") {
                    e.editorOptions.onValueChanged = function (args) {
                        $log.info('onValueChanged', args);
                        if (!self.opRecordedEdited) {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.row.data.qtyAccepted = args.value;
                        self.domain.recordEdited = true;
                        self.opRecordedEdited = true;
                    };
                } else if (e.dataField == "launchExternalType") {
                    e.editorElement.addClass( "uppercase" );
                    e.editorOptions.onValueChanged = function (args) {
                        $log.info('onValueChanged', args);
                        if (!self.opRecordedEdited) {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.row.data.launchExternalType = args.value.toUpperCase();
                        self.domain.recordEdited = true;
                        self.opRecordedEdited = true;
                    };
                } else if (e.dataField == "operationStatus") {
                    e.editorElement.addClass( "uppercase" );
                    e.editorOptions.onValueChanged = function (args) {
                        $log.info('onValueChanged', args);
                        if (!self.opRecordedEdited) {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.row.data.operationStatus = args.value.toUpperCase();
                        self.domain.recordEdited = true;
                        self.opRecordedEdited = true;
                    };
                } else if (e.dataField == "stepOrderSub") {
                    e.editorOptions.onValueChanged = function (args) {
                        $log.info('onValueChanged', args);
                        if (!self.opRecordedEdited) {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.row.data.stepOrderSub = args.value;
                        self.domain.recordEdited = true;
                        self.opRecordedEdited = true;
                    };
                } else if (e.dataField == "stepOrderDesc") {
                    e.editorOptions.onValueChanged = function (args) {
                        $log.info('onValueChanged', args);
                        if (!self.opRecordedEdited) {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.row.data.stepOrderDesc = args.value;
                        self.domain.recordEdited = true;
                        self.opRecordedEdited = true;
                    };
                } else if (e.dataField == "stepOrder") {
                    e.editorOptions.onValueChanged = function (args) {
                        $log.info('onValueChanged', args);
                        if (!self.opRecordedEdited) {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.row.data.stepOrder = args.value;
                        self.domain.recordEdited = true;
                        self.opRecordedEdited = true;
                    };
                } else if (e.dataField == "mfgPercentageCmplt") {
                    e.editorOptions.onValueChanged = (args) => {
                        $log.info('onValueChanged', args);
                        if (!self.opRecordedEdited) {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.row.data.mfgPercentageCmplt = args.value;
                        self.domain.recordEdited = true;
                        self.opRecordedEdited = true;
                    };
                    e.editorOptions.format = "#0";
                }
            }
        };

        return gridConfig;
    }

    openOperationFindForm(index) {
        if (this.domain.active && !this.isScreenReadOnly) {
            let datagrid = getGridInstance(this.workOrderStepGridContainer);
            this.gridKey = datagrid.getKeyByRowIndex(index);
            if (this.opRecordedEdited) {
                if (this.selectedStep !== this.gridKey) {
                    return;
                }
            }
            this.selectedStepIndex = this.opStepListGridData.indexOf(this.gridKey);
            this.selectedStep = this.gridKey;
            datagrid.selectRows(this.selectedStep, false);
            this.findFormLoaded.operationFindForm = true;
            this.timeout(() => {
                let params = {
                    "unsetAll": true
                };
                openOperationFindForm(this, params, false);
            }, 0);
        }
    }

    selectOperationFind (rows) {
        // this.findFormLoaded.operationFindForm = false;
        if (rows && rows.length > 0 && rows[0] && rows[0].operationCode) {
            if (!this.opRecordedEdited) {
                this.selectedStepCopy = angular.copy(this.selectedStep);
            }
            this.gridKey.operationCode = rows[0].operationCode;
            this.gridKey.operationDesc = rows[0].operationDesc;
            this.gridKey.opcodeRevision = rows[0].revision;
            // this.gridKey.fromHost = rows[0].opControlFromHost;
            this.gridKey.opControlInspection = rows[0].opControlInspection;
            this.gridKey.opControlManufacturing = rows[0].opControlManufacturing;
            this.gridKey.opControlOsp = rows[0].opControlOsp;
            this.gridKey.reworkStep = rows[0].reworkStep;
            // this.gridKey.hostOrganization = rows[0].hostOrganization;
            // this.gridKey.hostMrpType = rows[0].hostMrpType;
            //this.gridKey.businessUnit = rows[0].businessUnit;
            this.gridKey.launchExternalType = rows[0].launchExternalType;
            this.gridKey.planNumber = rows[0].planNumber;
            this.gridKey.planRevision = rows[0].planRevision;
            this.gridKey.goperationHistPk = rows[0].goperationHistPk;
            this.opRecordedEdited = true;
            this.domain.recordEdited = true;
        }
    }

    fillRowOpCodeDesc (row) {
        for (let j = 0; j < this.operationCodes.length; j++) {
            if (row.operationCode == this.operationCodes[j].operationCode) {
                row.operationDesc = this.operationCodes[j].operationDesc;
                row.opcodeRevision = this.operationCodes[j].revision;
                // row.fromHost = this.operationCodes[j].opControlFromHost;
                row.opControlInspection = this.operationCodes[j].opControlInspection;
                row.opControlManufacturing = this.operationCodes[j].opControlManufacturing;
                row.opControlOsp = this.operationCodes[j].opControlOsp;
                row.reworkStep = this.operationCodes[j].reworkStep;
                // row.hostOrganization = this.operationCodes[j].hostOrganization;
                // row.hostMrpType = this.operationCodes[j].hostMrpType;
                row.businessUnit = this.operationCodes[j].businessUnit;
                row.launchExternalType = this.operationCodes[j].launchExternalType;
                row.planNumber = this.operationCodes[j].planNumber;
                row.planRevision = this.operationCodes[j].planRevision;
                row.goperationHistPk = this.operationCodes[j].goperationHistPk;
            }
        }
    }

    // fillOpCodeDesc() {
    //     if (this.opStepListGridData) {
    //         for (let i = 0; i < this.opStepListGridData.length ; i++) {
    //             this.fillRowOpCodeDesc(this.opStepListGridData[i]);
    //         }
    //     }
    // }

    getRouteCodeData() {
        if (this.domain.selectedListRow && this.auditTrailRouteRev <= this.domain.selectedListRow.routeRev && this.auditTrailRouteRev != null) {
            let params = {
                "workOrder":    this.domain.selectedListRow.workOrder,
                "routeRev":     this.auditTrailRouteRev,
                "businessUnit": this.userData.businessUnit
            };

            this.dataService.getWoOpStepRel(params)
                .then(data => {
                    $log.info('operationList: ', data);
                    if (data.data.message) {
                        this.warningMessage = data.data.message;
                        angular.element('#generalRoutingOpWarningModal').modal('show');
                    } else {
                        this.opStepListGridData = data.data.woOpStepList;
                    }
                });
        }
    }

    getOperationCodes() {
        let params = {
            "businessUnit": this.userData.businessUnit,
        };

        return this.dataService.getAllRoutingOpCodes(params).then(data => {
            $log.info('routingList: ', data);
            if (data.data.message) {
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element('#generalRoutingOpWarningModal').modal('show');
            } else {
                this.operationCodes = data.data.operationList;
            }
        });
    }

    getOperationNotesData(data) {
        // if (this.opStepListGridData) {
        //     let request = {
        //         "stepSn": data.stepSn,
        //         "businessUnit": this.userData.businessUnit
        //     }

        //     this.woOpStepRelService.getOperationNotes(request)
        //         .then(data1 => {
        //             $log.info('Received: ', data1);
        //             if (data1.message && data1.messageType == 'ERROR') {
        //                 self.$state.go('error', { data: data1.message });
        //             }
        //             else {
        //                 this.operationNotes = data1;
        //                 this.stepOrderAttachSettings.attachmentGrp = data1.attachmentGrp;
        //             }
        //         });
        // }
        $log.info("getOperationNotesData: ", data);

        if (data) {
            this.stepOrderAttachSettings.isViewOnly = this.domain.screenIsViewOnly || (data.fromHost == 'T' && !this.allowEditRouteFromHost) || !this.canEditSteps() || this.viewOnly;
            this.stepOrderAttachSettings.attachmentGrp = data.stepOrderAttachmentGrp;
            this.operationNotes = data.text;
        }
    }

    departmentFind(idx) {
        this.index = idx;
        openDepartmentFindForm(this, null);
        angular.element('#departmentQuery').modal('show');
    }

    departmentFindFormGridClickOK(rows) {
        angular.element('#departmentQuery').modal('hide');
        if (rows[0].deptCode != this.opStepListGridData[this.index].deptCode) {
            this.opStepListGridData[this.index].deptCode = rows[0].deptCode;
            this.opRecordedEdited = true;
            this.domain.recordEdited = true;
        }
    }

    openProcessCodeFindForm (idx) {
        this.index = idx;
        angular.element( '#processCodeQuery' ).modal( 'show' );
        openProcessCodeFindForm( this );
    }

    processCodeFindFormGridClickOK ( selectedRow ) {
        angular.element( '#processCodeQuery' ).modal( 'hide' );
        if (selectedRow[0].processCode != this.opStepListGridData[this.index].processCode) {
            this.opStepListGridData[this.index].processCode = selectedRow[0].processCode;
            this.opRecordedEdited = true;
            this.domain.recordEdited = true;
        }
    }

    openAssetNumberFindFormModal(idx) {
        this.index = idx;
        angular.element("#assetNumberQuery").modal("show");
        openAssetNumberFindForm(this, false, null, null);
    }

    assetNumberFindFormGridClickOK(selectedRows) {
        angular.element('#assetNumberQuery').modal("hide");
        if (selectedRows && selectedRows.length > 0 && selectedRows[0].toolNum != this.opStepListGridData[this.index].toolNum) {
            this.opStepListGridData[this.index].toolNum = selectedRows[0].toolNum;
            this.opRecordedEdited = true;
            this.domain.recordEdited = true;
        }
    }

    openSkillLevelFindFormModal(idx) {
        this.index = idx;
        angular.element("#skillLevelQuery").modal("show");
        openSkillLevelFindForm(this);
    }

    skillLevelFindFormGridClickOK(selectedRowData) {
        if (selectedRowData && selectedRowData.skillLevel && selectedRowData.skillLevel != this.opStepListGridData[this.index].skillLevel) {
            this.opStepListGridData[this.index].skillLevel = selectedRowData.skillLevel;
        }
    }

    workCenterFind(idx) {
        this.index = idx;
        openWorkCenterFindForm(this);
    }

    workCenterFindFormGridClickOK(row) {
        angular.element('#workCenterQuery').modal('show');
        if (row.workCenter != this.opStepListGridData[this.index].workCenter) {
            this.opStepListGridData[this.index].workCenter = row.workCenter;
            this.opRecordedEdited = true;
            this.domain.recordEdited = true;
        }
    }

    updateText() {
        if (this.opRecordedEdited == false) {
            this.selectedStepCopy = angular.copy(this.selectedStep);
        }
        this.selectedStep.text = this.operationNotes;
        this.selectedStep.textEdited = true;
        this.domain.recordEdited = true;
        this.opRecordedEdited = true;
    }

    saveAttachments(grp) {
        if (this.opRecordedEdited == false) {
            this.selectedStepCopy = angular.copy(this.selectedStep);
        }
        this.selectedStep.stepOrderAttachmentGrp = grp;
        this.domain.recordEdited = true;
        this.opRecordedEdited = true;
    }

    canEditSteps() {
        return this.domain.selectedListRow && !this.checkWorkOrderNotOpen(this.domain.selectedListRow);
    }
}

export default WOOpStepRelController;
