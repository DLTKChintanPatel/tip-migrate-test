// LINT_TAG A5C7D542E7D5107221DB5F033D4B4B4DB1FC32E8C0F8A4D87BABAB339EDB615C
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { openOperationFindForm } from '../../../../common/operationFindForm/operationFindForm.controller';
import { openWorkCenterFindForm } from '../../../../common/workCenterFind/workCenterFind.controller';
import { openDepartmentFindForm } from '../../../../common/departmentFindForm/departmentFindForm.controller';
import GridController, { getGridInstance, initGridStateStoring, getToolBarConfig, focusGridCell } from '../../../../grid/grid.controller';
import MdManufacturingPlanRoutingController from '../mdManufacturingPlanRouting.controller';

class MdManufacturingPlanRoutingOpStepController extends MdManufacturingPlanRoutingController {
    constructor(dataService, mdManufacturingPlanDomain, mdManufacturingPlanService, mdManufacturingPlanRoutingService, mdManufacturingPlanRoutingOpStepService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $compile) {
        super("MdManufacturingPlanRoutingOpStep", dataService, mdManufacturingPlanDomain, mdManufacturingPlanService, mdManufacturingPlanRoutingService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.Scope = $scope;
        this.$compile = $compile;
        this.mdManufacturingPlanRoutingOpStepService = mdManufacturingPlanRoutingOpStepService;
        this.operationCodes = [];
        // this.getOperationCodeDetailsListForMfg();
        this.getOperationCodes();
        this.opStepListGridData = [];
        this.findFormLoaded = {};
        this.gridListContainer = 'mfgRoutingStepGridListContainer';
        this.opStepListGenericName = 'mfgRoutingStepGridListGenericName';
        if (this.domain.routingData && this.domain.routingData.operationSteps) {
            this.opStepListGridData = this.domain.routingData.operationSteps;
            // this.fillOpCodeDesc();
        }
        this.opRecordedEdited = false;
        this.domain.recordEdited = false;
        this.recordEdited = false;
        this.opNewRecord = false;
        this.newRec = 0;
        this.continueModel = [];
        this.isCommaneOperation = false;
        this.dataWithCommaneOperation = null;

        var self = this;

        $scope.$on('ROUTING_CREATE', function(event, arg) {
            self.navigateToRouteTab();
        });

        $scope.$on('ROUTING_CHANGED', function(event, arg) {
            self.opStepListGridData = self.domain.routingData.operationSteps;
            self.getOperationCodes();
            if (self.opStepListGridData && self.opStepListGridData.length > 0) {
                self.selectedStepIndex = 0;
                self.selectedStep = self.opStepListGridData[self.selectedStepIndex];
                self.domain.currentSelectedRoutingOperationStep = self.selectedStep;
                let dataGrid = getGridInstance( self.gridListContainer );
                dataGrid.selectRows(self.selectedStep, false );
                // self.calculateGOperationPks();
            } else {
                self.opStepListGridData = [];
                self.domain.routingData.operationSteps = self.opStepListGridData;
                self.selectedStepIndex = 0;
                self.selectedStep = {};
                self.domain.currentSelectedRoutingOperationStep = self.selectedStep;
            }
            self.opRecordedEdited = false;
            self.domain.recordEdited = false;
            self.recordEdited = false;
        });

        $scope.$on('$stateChangeStart', (event, toState, toParams, fromState, fromParams) => {
            if (this.opRecordedEdited || this.recordEdited) {
                event.preventDefault();
                this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                angular.element('#generalRoutingOpWarningModal').modal('show');
            } else if (!toState.name.includes("routing") && this.canAddToPlan() && !this.continueWithoutSaving) {
                let goingToStateWithoutSaving = toState.name;
                $log.info("goingtostate=", toState.name);
                event.preventDefault();
                this.messageDialogBoxService.show(this.vari[0].WARN_ON_NO_ADD_TO_PLAN, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                    if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.continueWithoutSaving = true;
                        this.$state.go(goingToStateWithoutSaving, {});
                    }
                });
            }
        });

        $scope.$on('GO_TO_MFG_SPECIFIC_INSTRUCTION', function(event, arg) {
            self.domain.currentSelectedRoutingOperationStep = self.selectedStep;
            self.$state.go('app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructionlist');
        });
    }

    calculateGOperationPks() {
        // this.opStepListGridData = this.opStepListGridData.map(row => {
        //     this.operationCodes.forEach(op => {
        //         if (op.operationCode == row.operationCode) {
        //             row.commonOperation = op.commonOperation;
        //         }
        //     });
        //     return row;
        // });
        // this.fillOpCodeDesc();
    }

    // getOperationCodeDetailsListForMfg() {
    //     let params = {
    //         "planNumber":   this.domain.currentSelectedRecord.planNumber,
    //         "planRevision": this.domain.currentSelectedRecord.planRevision,
    //         "businessUnit": this.userData.businessUnit
    //     };
    //     this.dataService.getOperationCodeDetailsListForMfg(params).then(data => {
    //         console.log(data);
    //         if (data.data.message) {
    //             this.warningMessage = data.data.message;
    //             angular.element('#generalRoutingModal').modal('show');
    //         } else {
    //             this.operationCodes = data.data.operationCodeList ? data.data.operationCodeList : [];
    //             this.calculateGOperationPks();
    //             this.gridListConfig = this.getListGridConfigs(this);
    //         }
    //     });
    // }

    getOperationCodes() {
        let params = {
            "planNumber":   this.domain.currentSelectedRecord.planNumber,
            "planRevision": this.domain.currentSelectedRecord.planRevision,
            "businessUnit": this.userData.businessUnit
        };

        return this.dataService.getRoutingOpCodes(params)
            .then(data => {
                console.log(data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalRoutingModal').modal('show');
                } else {
                    // this.updateValueMap = true;
                    this.operationCodes = data.data.operationList ? data.data.operationList : [];
                    // this.calculateGOperationPks();
                    this.gridListConfig = this.getListGridConfigs(this);
                    // this.fillOpCodeDesc();
                }
            });
    }

    addStepRelation() {
        var self = this;
        this.opRecordedEdited = true;
        this.domain.recordEdited = true;
        this.recordEdited = true;
        this.opNewRecord = true;
        this.domain.routeRecordEdited = true;
        let params = {
            "stepOrderSub":           1,
            "routeNumber":            self.domain.routingData.gRouteCode.routeNumber,
            "altOperation":           "N",
            "launchExternalType":     "N",
            "operationCode":          '',
            "routingSequenceId":      self.domain.routingData.gRouteCode.routingSequenceId,
            "opControlInspection":    'F',
            "opControlManufacturing": 'F',
            "opControlOsp":           'F',
            "fromHost":               'F',
            "reworkStep":             'F'

        };
        this.selectedStepIndex = this.selectedStepIndex != null ? this.selectedStepIndex + 1 : this.opStepListGridData.length;
        if (this.selectedStepIndex > this.opStepListGridData.length) {
            this.selectedStepIndex = this.opStepListGridData.length;
        }
        this.opStepListGridData.splice(this.selectedStepIndex, 0, params);
        this.selectedStep = params;
        this.domain.currentSelectedRoutingOperationStep = params;
        this.newRec = this.selectedStepIndex;
        let dataGrid = getGridInstance( this.gridListContainer );
        dataGrid.selectRowsByIndexes( this.selectedStepIndex );
        this.clearCommonOperationCheck(this);
    }

    RowValidation(data, applyingStepList) {
        let response = true;
        if (data.stepOrder) {
            if (data.operationCode) {
                var duplicate = 0;
                for (var i = 0; i < this.opStepListGridData.length;i++) {
                    if ((this.opStepListGridData[i].stepOrder == data.stepOrder) &&
                    ((this.opStepListGridData[i].stepOrderSub == data.stepOrderSub))) {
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

        response = this.opStepListValid(data, applyingStepList);

        return response;
    }

    saveStepRelation() {
        if (this.RowValidation(this.selectedStep, false)) {
            this.opRecordedEdited = false;
            this.domain.recordEdited = false;
            this.recordEdited = true;
            this.opNewRecord = false;
            this.newRec = this.selectedStepIndex;
            // if (this.dataWithCommaneOperation != null && this.isCommaneOperation) {
            //     let warningMessage = this.vari[0].REMOVING_THE_OPERATION_COMMON_OPERATION_FLAG_WILL_CLONE_THE_OPERATION_CODE_AND_UPDATE_THE_ROUGING_TO_MAKE_THE_OPERATION_CODE_PLAN_SPECIFIC;
            //     warningMessage = warningMessage.replace("%1%", '(' + this.dataWithCommaneOperation.operationCode + ')');

            //     this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            //         if (res != this.enums.MESSAGE_DIALOG_BOX.YES) {
            //             this.rowCancelChanges();
            //         }
            //     });
            this.clearCommonOperationCheck(this);
            // }
        }
    }

    clearCommonOperationCheck(self) {
        self.dataWithCommaneOperation = null;
        self.isCommaneOperation = false;
    }

    rowCancelChanges() {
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
                let dataGrid = getGridInstance( this.gridListContainer );
                dataGrid.selectRows(this.selectedStep, false );
            }
        } else {
            if (this.selectedStepCopy) {
                this.selectedStep = this.selectedStepCopy;
                this.opStepListGridData[this.selectedStepIndex] = this.selectedStepCopy;
            }
        }

        this.domain.currentSelectedRoutingOperationStep = this.selectedStep;
        this.opRecordedEdited = false;
        this.domain.recordEdited = false;
        this.opNewRecord = false;
        this.clearCommonOperationCheck(this);
    }

    deleteStepRelation() {
        //this.domain.routeRecordEdited = true;
        this.opRecordedEdited = true;
        this.domain.recordEdited = true;
        this.recordEdited = true;
        this.opStepListGridData.splice(this.selectedStepIndex, 1);
        if (this.opStepListGridData.length > 0) {
            if (this.selectedStepIndex == 0) {
                this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
            } else {
                this.selectedStepIndex--;
                this.newRec = this.selectedStepIndex;
                this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
            }
            this.domain.currentSelectedRoutingOperationStep = this.selectedStep;
            let dataGrid = getGridInstance( this.gridListContainer );
            dataGrid.selectRows(this.selectedStep, false );
        }
        this.clearCommonOperationCheck(this);
    }

    applyRequest() {
        this.warningMessage = this.vari[0].APPLY_SESSION_CHANGES;
        this.continueModel = this.applyStepRelation;
        this.clearCommonOperationCheck(this);
        angular.element('#yesRoutingOpWarningModal').modal('show');
    }

    trueToT(obj) {
        obj.opControlManufacturing = obj.opControlManufacturing === true || obj.opControlManufacturing == 'T' ? 'T' : 'F';
        obj.opControlInspection = obj.opControlInspection === true || obj.opControlInspection == 'T' ? 'T' : 'F';
        obj.opControlOsp = obj.opControlOsp === true || obj.opControlOsp == 'T' ? 'T' : 'F';
        obj.reworkStep = obj.reworkStep === true || obj.reworkStep == 'T' ? 'T' : 'F';
        obj.fromHost = obj.fromHost === true || obj.fromHost == 'T' ? 'T' : 'F';
    }

    applyStepRelation() {
        var allowSave = true;
        for (var i = 0; i < this.opStepListGridData.length;i++) {
            if (!this.RowValidation(this.opStepListGridData[i], true)) {
                allowSave = false;
            }
            this.trueToT(this.opStepListGridData[i]);
        }

        if (allowSave == true) {
            let params = {
                "businessUnit":            this.userData.businessUnit,
                "isNew":                   false,
                "planNumber":              this.domain.currentSelectedRecord.planNumber,
                "planRevision":            this.domain.currentSelectedRecord.planRevision,
                "routeCode":               this.domain.routingData.gRouteCode,
                "operationSteps":          this.opStepListGridData,
                "forceCloneOperationList": lodash.get(this, "opStepListGridData", []).filter(r => r.commonOperation == false).map(r => r.operationCode)
            };
            this.domain.oldRouteCode = angular.copy(this.domain.routingData.gRouteCode);
            this.dataService.applyRoutingOperationStepsForMfg(params)
                .then(data => {
                    $log.info('routingList: ', data);
                    if (data.data.message) {
                        this.warningMessage = data.data.message;
                        angular.element('#generalRoutingOpWarningModal').modal('show');
                    } else {
                        this.domain.routingData.gRouteCode = data.data.routeCode;
                        this.domain.routingData.operationSteps = data.data.operationSteps;
                        this.domain.clonedRoutingData = angular.copy(this.domain.routingData);
                        // this.getOperationCodeDetailsListForMfg();
                        this.opStepListGridData = data.data.operationSteps;
                        // this.fillOpCodeDesc();
                        this.domain.newRouteRecord = false;
                        this.domain.routeRecordEdited = false;
                        this.recordEdited = false;

                        for (let j = 0; j < this.opStepListGridData.length; j++) {
                            if (this.selectedStep.stepOrder == this.opStepListGridData[j].stepOrder) {
                                this.selectedStepIndex = j;
                            }
                        }

                        this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
                        this.domain.currentSelectedRoutingOperationStep = this.selectedStep;
                        this.scope.$broadcast('ROUTING_CHANGED');
                        this.domain.currentScreenName = this.name;
                        this.newRec = this.selectedStepIndex;
                        this.scope.$broadcast('MASS_UPDATE_WORK_ORDER');
                        // this.$timeout(() => {
                        this.getOperationCodes();
                        // }, 0);
                        this.loadRoutingOperationsData(this.domain.routingData.gRouteCode);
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
        this.clearCommonOperationCheck(this);
        angular.element('#yesRoutingOpWarningModal').modal('show');
    }

    cancelStepRelation() {
        this.opRecordedEdited = false;
        this.domain.recordEdited = false;
        this.recordEdited = false;
        this.cancelRouting();
    }

    getListGridConfigs () {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        //When user reload the page then vari is null that's why we are passing empty object to prevent exception
        gridConfig.columns = this.mdManufacturingPlanRoutingOpStepService.getListGridColumns(this.vari ? this.vari[0] : {});
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.bindingOptions = {
            "editing.allowUpdating": "vm.gridcanedit",
            "dataSource":            "vm.results"
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            // if (self.updateValueMap && e.component) {
            //     this.$timeout(() => {
            //         // e.component.columnOption("goperationPk").lookup.update();
            //         // e.component.columnOption("goperationPk").lookup.updateValueMap();
            //         // self.updateValueMap = false;
            //         e.component.refresh();
            //     }, 0);
            // }
            var keys = e.component.getSelectedRowKeys();

            if (keys.length != 0 && ((e.component.getSelectedRowKeys()[0].commonOperation == 'T' || e.component.getSelectedRowKeys()[0].commonOperation == true) && this.domain.routingData.gRouteCode.planApprovalStatus == 'NEW') ) {
                self.dataWithCommaneOperation = e.component.getSelectedRowKeys()[0];
                // e.component.columnOption("commonOperation", "allowEditing", true);
            }

            if (self.dataWithCommaneOperation != null && keys.length != 0) {
                if (e.component.getSelectedRowKeys()[0].commonOperation == 'F' || e.component.getSelectedRowKeys()[0].commonOperation == false) {
                    self.isCommaneOperation = true;
                }
            }

            if ( keys.length == 0 && !self.newRec) {
                if (this.domain.currentSelectedSpecificInstructionRecord && this.domain.currentSelectedSpecificInstructionRecord.operationCode) {
                    let rowToSelect = e.component.getVisibleRows().find(row => {
                        if (this.domain.currentSelectedSpecificInstructionRecord.stepOrder && this.domain.currentSelectedSpecificInstructionRecord.stepOrderSub) {
                            return row.data.operationCode === this.domain.currentSelectedSpecificInstructionRecord.operationCode
                                && row.data.stepOrder === this.domain.currentSelectedSpecificInstructionRecord.stepOrder
                                && row.data.stepOrderSub === this.domain.currentSelectedSpecificInstructionRecord.stepOrderSub;
                        } else {
                            return row.operationCode === this.domain.currentSelectedSpecificInstructionRecord.operationCode;
                        }
                    });
                    e.component.selectRows(rowToSelect.key);
                    this.domain.currentSelectedSpecificInstructionRecord = null;
                } else {
                    e.component.selectRowsByIndexes( 0 );
                    self.selectedStepIndex = 0;
                    self.selectedStep = self.opStepListGridData[self.selectedStepIndex];
                    self.domain.currentSelectedRoutingOperationStep = self.selectedStep;
                }
            } else {
                e.component.selectRowsByIndexes( self.newRec );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (self.opRecordedEdited == false) {
                self.selectedStepIndex = self.opStepListGridData.indexOf(e.selectedRowsData[0]);
                self.selectedStep = self.opStepListGridData[self.selectedStepIndex];
                self.domain.currentSelectedRoutingOperationStep = self.selectedStep;
            } else {
                e.component.selectRowsByIndexes( self.selectedStepIndex );
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };

        gridConfig.onInitNewRow = ( e ) => {
            e.data.stepOrderSub = 1;
            e.data.routingNumber = this.domain.routingData.gRouteCode.routingNumber;
            e.data.altOperation = "N";
            e.data.launchExternalType = "N";
            e.data.routingSequenceId = this.domain.routingData.gRouteCode.routingSequenceId;
            e.data.opControlInspection = 'F';
            e.data.opControlManufacturing = 'F';
            e.data.opControlOsp = 'F';
            e.data.fromHost = 'F';
        };

        gridConfig.onCellClick = ( e ) => {
            if (lodash.get(e, "column.dataField", "") == "commonOperation") {
                if (e.data && ((e.data.commonOperation == 'T' || e.data.commonOperation == true) && this.domain.routingData.gRouteCode.planApprovalStatus == 'NEW') ) {
                    self.dataWithCommaneOperation = e.data;
                    // e.component.columnOption("commonOperation", "allowEditing", true);
                } else {
                    // e.component.columnOption("commonOperation", "allowEditing", false);
                }
            }
            let index = self.opStepListGridData.indexOf( e.data );
            if (self.opRecordedEdited == false) {
                self.newRec = index;
                e.component.selectRowsByIndexes( self.newRec );
            } else {
                if (index >= 0 && index != self.selectedStepIndex) {
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element('#generalRoutingOpWarningModal').modal('show');
                }
                e.cancel = true;
            }
        };

        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );

            //var keys = e.component.getSelectedRowKeys();

            // if ( keys.length != 0 ) {
            //     self.newRec = self.opStepListGridData.indexOf( e.data );
            //     e.component.selectRowsByIndexes( self.newRec );
            // }
            var index = self.opStepListGridData.indexOf( e.data );
            if (self.opRecordedEdited == true && (index >= 0 && index != self.selectedStepIndex)) {
                e.cancel = true;
            }
            if (e.data.launchExternalType == "P" && (e.column.dataField == "opControlInspection" || e.column.dataField == "opControlManufacturing" || e.column.dataField == "opControlOsp")) {
                e.cancel = true;
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each( columns, function ( index, col ) {
                if ( col.dataField === 'launchExternalType' ) {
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
                if ( col.dataField === 'altOperation' ) {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'Y', "value": 'Y' },
                            { "key": 'N', "value": 'N' },
                        ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                    col.cellTemplate = (container, options) => {
                        container.append(options.data.altOperation);
                        if (options.data.planNumber === 0 && !!options.data.alternateGrp) {
                            container.addClass('readonly');
                        } else {
                            container.removeClass('readonly');
                        }
                    };
                }
                if ( col.dataField === 'operationCode' ) {
                    col.cellTemplate = (container, options) => {
                        container.append(`${options.data.operationCode ? options.data.operationCode : ""}`);
                        container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openOperationFindForm(${options.rowIndex})"></i>`)(self.Scope));
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.operationCode,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    if (e.value) {
                                        let params = {
                                            "operation":    e.value.toUpperCase(),
                                            "businessUnit": self.userData.businessUnit
                                        };
                                        self.dataService.getOperation(params).then(result => result.data).then(data => {
                                            if (data && !data.message) {
                                                if (data.appliesToMfg == 'T') {
                                                    if (self.opRecordedEdited == false) {
                                                        self.selectedStepCopy = angular.copy(self.selectedStep);
                                                    }
                                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                                    options.data.operationCode = e.value ? e.value.toUpperCase() : '';
                                                    self.fillRowOpCodeDesc(options.data);
                                                    self.opRecordedEdited = true;
                                                    self.domain.recordEdited = true;
                                                } else {
                                                    this.messageDialogBoxService.show(this.getVariMessage('OP_NOT_APPLICABLE_TO_MFG_PLAN'), this.enums.MESSAGE_DIALOG_BOX.OK);
                                                    options.setValue(e.previousValue);
                                                    options.data.operationCode = e.previousValue;
                                                }
                                            } else if (data && data.message) {
                                                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                                            }
                                        });
                                    } else {
                                        if (self.opRecordedEdited == false) {
                                            self.selectedStepCopy = angular.copy(self.selectedStep);
                                        }
                                        options.setValue(e.value ? e.value.toUpperCase() : '');
                                        options.data.operationCode = e.value ? e.value.toUpperCase() : '';
                                        self.fillRowOpCodeDesc(options.data);
                                        self.opRecordedEdited = true;
                                        self.domain.recordEdited = true;
                                    }
                                }
                            });
                        let template = "";
                        template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openOperationFindForm(${options.rowIndex})">`;
                        template += `</i>`;
                        cellElement.append(self.$compile(template)(self.Scope));
                    };
                }
                if ( col.dataField === 'deptCode' ) {
                    col.cellTemplate = (container, options) => {
                        if (options.data.deptCode) {
                            container.append(`${options.data.deptCode}`);
                        } else {
                            container.append(`${""} `);
                        }
                        container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openDepartmentFind(${options.rowIndex})"></i>`)(self.Scope));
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
                                    options.data.deptCode = e.value ? e.value.toUpperCase() : '';
                                    self.opRecordedEdited = true;
                                    self.domain.recordEdited = true;
                                }
                            });
                        let template = "";
                        template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openDepartmentFind(${options.rowIndex})">`;
                        template += `</i>`;
                        cellElement.append(self.$compile(template)(self.Scope));
                    };
                }
                if ( col.dataField === 'workCenter' ) {
                    col.cellTemplate = (container, options) => {
                        if (options.data.workCenter) {
                            container.append(`${options.data.workCenter}`);
                        } else {
                            container.append(`${""} `);
                        }
                        container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.workCenterFind(${options.rowIndex})"></i>`)(self.Scope));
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
                                    options.data.workCenter = e.value ? e.value.toUpperCase() : '';
                                    self.opRecordedEdited = true;
                                    self.domain.recordEdited = true;
                                }
                            });
                        let template = "";
                        template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.workCenterFind(${options.rowIndex})">`;
                        template += `</i>`;
                        cellElement.append(self.$compile(template)(self.Scope));
                    };
                }
                if (col.dataField === 'stepOrder') {
                    col.cellTemplate = (container, options) => {
                        container.append(options.data.stepOrder);
                        if (options.data.alternateGrp) {
                            container.addClass('readonly');
                        } else {
                            container.removeClass('readonly');
                        }
                    };
                }
                if (col.dataField === 'stepOrderSub') {
                    col.cellTemplate = (container, options) => {
                        container.append(options.data.stepOrderSub);
                        if (options.data.alternateGrp) {
                            container.addClass('readonly');
                        } else {
                            container.removeClass('readonly');
                        }
                    };
                }
                if (col.dataField === 'alternateGrp') {
                    col.cellTemplate = (container, options) => {
                        container.append(options.data.alternateGrp);
                        if (options.data.altOperation !== 'Y') {
                            container.addClass('readonly');
                        } else {
                            container.removeClass('readonly');
                        }
                    };
                }
            });
        };

        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );

            e.editorOptions.onFocusIn = function(args) {
                args.element.find("input").select();
            };

            // if (e.dataField == "operationCode") {
            //     e.editorOptions.onValueChanged = function ( args ) {
            //         $log.info( 'onValueChanged', args );
            //         if (self.opRecordedEdited == false)  {
            //             self.selectedStepCopy = angular.copy(self.selectedStep);
            //         }
            //         e.row.data.operationCode = args.value.toUpperCase();
            //         this.fillRowOpCodeDesc(e.row.data);

            //         //self.domain.routeRecordEdited = true;
            //         self.opRecordedEdited = true;
            //         self.recordEdited = true;
            //     };
            // }

            if ( e.parentType == 'dataRow' ) {
                // if (e.dataField == 'operationCode') {
                //     e.editorElement.addClass( "uppercase" );
                //     e.editorOptions.onValueChanged = (args) => {
                //         if (self.opRecordedEdited == false)  {
                //             self.selectedStepCopy = angular.copy(self.selectedStep);
                //         }
                //         e.row.data.operationCode = args.value.toUpperCase();
                //         self.fillRowOpCodeDesc(e.row.data);
                //         self.opRecordedEdited = true;
                //     };
                // }
                if ( e.dataField == 'launchExternalType' ) {
                    e.editorElement.addClass( "uppercase" );
                    e.editorOptions.onValueChanged = (args) => {
                        if (self.opRecordedEdited == false)  {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.setValue(args.value.toUpperCase());
                        self.opRecordedEdited = true;
                        if (args.value == "P") {
                            self.selectedStep.opControlInspection = false;
                            self.selectedStep.opControlManufacturing = true;
                            self.selectedStep.opControlOsp = false;
                        }
                    };
                } else if ( e.dataField == 'deptCode' ) {
                    e.editorElement.addClass( "uppercase" );
                    e.editorOptions.onValueChanged = (args) => {
                        if (self.opRecordedEdited == false)  {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.setValue(args.value.toUpperCase());
                        self.opRecordedEdited = true;
                    };
                } else if ( e.dataField == 'workCenter' ) {
                    e.editorElement.addClass( "uppercase" );
                    e.editorOptions.onValueChanged = (args) => {
                        if (self.opRecordedEdited == false)  {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.setValue(args.value.toUpperCase());
                        self.opRecordedEdited = true;
                    };
                } else if ( e.dataField == 'reworkType' ) {
                    e.editorElement.addClass( "uppercase" );
                    e.editorOptions.onValueChanged = (args) => {
                        if (self.opRecordedEdited == false)  {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.setValue(args.value.toUpperCase());
                        self.opRecordedEdited = true;
                    };
                } else if ( e.dataField == 'operationHours' ) {
                    e.editorElement.addClass( "uppercase" );
                    e.editorOptions.onValueChanged = (args) => {
                        if (self.opRecordedEdited == false)  {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.setValue(args.value.toUpperCase());
                        self.opRecordedEdited = true;
                    };
                } else if ( e.dataField == 'altOperation' ) {
                    e.editorOptions.readOnly = !!e.row.data.alternateGrp;
                    e.editorElement.addClass( "uppercase" );
                    e.editorOptions.onValueChanged = (args) => {
                        if (self.opRecordedEdited == false)  {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.setValue(args.value.toUpperCase());
                        self.opRecordedEdited = true;
                    };
                } else if ( e.dataField == 'priorityOverrideType' ) {
                    e.editorElement.addClass( "uppercase" );
                    e.editorOptions.onValueChanged = (args) => {
                        if (self.opRecordedEdited == false)  {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.setValue(args.value.toUpperCase());
                        self.opRecordedEdited = true;
                    };
                } else if ( e.dataField == 'routingSequenceId' ) {
                    e.editorElement.addClass( "uppercase" );
                    e.editorOptions.onValueChanged = (args) => {
                        if (self.opRecordedEdited == false)  {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.setValue(args.value);
                        self.opRecordedEdited = true;
                    };
                } else if (e.dataField == 'commonOperation') {
                    e.editorOptions.onValueChanged = (args) => {
                        if (self.opRecordedEdited == false) {
                            self.selectedStep = e.row.data;
                            self.domain.currentSelectedRoutingOperationStep = self.selectedStep;
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                            let dataGrid = getGridInstance(this.gridListContainer);
                            dataGrid.selectRows(self.selectedStep);
                        } else if (e.row && e.row.data && self.selectedStepCopy
                            && e.row.data.stepOrder != self.selectedStepCopy.stepOrder
                            && e.row.data.stepOrderSub != self.selectedStepCopy.stepOrderSub) {
                            e.setValue(e.row.data.commonOperation);
                            return;
                        }
                        if (self.selectedStepCopy.commonOperation == 'T' || self.selectedStepCopy.commonOperation === true) {
                            e.setValue(args.value);
                            this.dataWithCommaneOperation = self.selectedStepCopy;
                            self.opRecordedEdited = true;
                        } else {
                            e.setValue(false);
                        }
                    };
                } else if (e.dataField == 'stepOrder') {
                    e.editorOptions.readOnly = !!e.row.data.alternateGrp;
                    e.editorOptions.onValueChanged = (args) => {
                        if (self.opRecordedEdited == false) {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.setValue(args.value);
                        self.opRecordedEdited = true;
                    };
                } else if (e.dataField == 'stepOrderDesc') {
                    e.editorOptions.onValueChanged = (args) => {
                        if (self.opRecordedEdited == false) {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.setValue(args.value);
                        self.opRecordedEdited = true;
                    };
                } else if (e.dataField == 'stepOrderSub') {
                    e.editorOptions.readOnly = !!e.row.data.alternateGrp;
                    e.editorOptions.onValueChanged = (args) => {
                        if (self.opRecordedEdited == false) {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.setValue(args.value);
                        self.opRecordedEdited = true;
                    };
                } else if (e.dataField == 'opControlInspection') {
                    e.editorOptions.onValueChanged = (args) => {
                        if (self.opRecordedEdited == false) {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.setValue(args.value);
                        self.opRecordedEdited = true;
                    };
                } else if (e.dataField == 'opControlManufacturing') {
                    e.editorOptions.onValueChanged = (args) => {
                        if (self.opRecordedEdited == false) {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.setValue(args.value);
                        self.opRecordedEdited = true;
                    };
                } else if (e.dataField == 'opControlOsp') {
                    e.editorOptions.onValueChanged = (args) => {
                        if (self.opRecordedEdited == false) {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.setValue(args.value);
                        self.opRecordedEdited = true;
                    };
                } else if (e.dataField == 'reworkStep') {
                    e.editorOptions.onValueChanged = (args) => {
                        if (self.opRecordedEdited == false) {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.setValue(args.value);
                        self.opRecordedEdited = true;
                    };
                } else if ( e.dataField == 'alternateGrp' ) {
                    e.editorOptions.onValueChanged = (args) => {
                        if (self.opRecordedEdited == false) {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.setValue(args.value);
                        self.opRecordedEdited = true;
                    };
                    e.editorOptions.readOnly = e.row.data.altOperation !== 'Y';
                }
            }
            self.domain.recordEdited = self.opRecordedEdited;
        };

        gridConfig.onRowUpdating = ( e ) => {
            if ( e.newData.operationCode ) {
                e.newData.operationCode = e.newData.operationCode ? e.newData.operationCode.toUpperCase() : null;
            }
            if ( e.newData.launchExternalType ) {
                e.newData.launchExternalType = e.newData.launchExternalType ? e.newData.launchExternalType.toUpperCase() : null;
            }
            if ( e.newData.deptCode ) {
                e.newData.deptCode = e.newData.deptCode ? e.newData.deptCode.toUpperCase() : null;
            }
            if ( e.newData.workCenter ) {
                e.newData.workCenter = e.newData.workCenter ? e.newData.workCenter.toUpperCase() : null;
            }
            if ( e.newData.reworkType ) {
                e.newData.reworkType = e.newData.reworkType ? e.newData.reworkType.toUpperCase() : null;
            }
            if ( e.newData.operationHours ) {
                e.newData.operationHours = e.newData.operationHours ? e.newData.operationHours.toUpperCase() : null;
            }
            if ( e.newData.altOperation ) {
                e.newData.altOperation = e.newData.altOperation ? e.newData.altOperation.toUpperCase() : null;
            }
            if ( e.newData.priorityOverrideType ) {
                e.newData.priorityOverrideType = e.newData.priorityOverrideType ? e.newData.priorityOverrideType.toUpperCase() : null;
            }
            if ( e.newData.routingSequenceId ) {
                e.newData.routingSequenceId = e.newData.routingSequenceId ? e.newData.routingSequenceId.toUpperCase() : null;
            }
        };

        gridConfig.onRowInserting = ( e ) => {
            if ( e.data.operationCode ) {
                e.data.operationCode = e.data.operationCode ? e.data.operationCode.toUpperCase() : null;
            }
            if ( e.data.launchExternalType ) {
                e.data.launchExternalType = e.data.launchExternalType ? e.data.launchExternalType.toUpperCase() : null;
            }
            if ( e.data.deptCode ) {
                e.data.deptCode = e.data.deptCode ? e.data.deptCode.toUpperCase() : null;
            }
            if ( e.data.workCenter ) {
                e.data.workCenter = e.data.workCenter ? e.data.workCenter.toUpperCase() : null;
            }
            if ( e.data.reworkType ) {
                e.data.reworkType = e.data.reworkType ? e.data.reworkType.toUpperCase() : null;
            }
            if ( e.data.operationHours ) {
                e.data.operationHours = e.data.operationHours ? e.data.operationHours.toUpperCase() : null;
            }
            if ( e.data.altOperation ) {
                e.data.altOperation = e.data.altOperation ? e.data.altOperation.toUpperCase() : null;
            }
            if ( e.data.priorityOverrideType ) {
                e.data.priorityOverrideType = e.data.priorityOverrideType ? e.data.priorityOverrideType.toUpperCase() : null;
            }
            if ( e.data.routingSequenceId ) {
                e.data.routingSequenceId = e.data.routingSequenceId ? e.data.routingSequenceId.toUpperCase() : null;
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.opStepListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.opStepListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
        };

        return gridConfig;
    }

    openOperationFindForm(index) {
        if (this.allowUpdatingRoute()) {
            let datagrid = getGridInstance(this.gridListContainer);
            this.gridKey = datagrid.getKeyByRowIndex(index);
            if (this.opRecordedEdited) {
                if (this.selectedStep !== this.gridKey) {
                    return;
                }
            }
            this.selectedStepIndex = this.opStepListGridData.indexOf(this.gridKey);
            this.selectedStep = this.gridKey;
            this.domain.currentSelectedRoutingOperationStep = this.selectedStep;
            datagrid.selectRows(this.selectedStep, false);
            this.findFormLoaded.operationFindForm = true;
            this.$timeout(() => {
                let params = {
                    "appliesTo": [
                        'APPLIES_TO_MFG'
                    ],
                    "planNumber": null, // this.domain.currentSelectedRecord.planNumber
                    // nullPlanNumber: true
                };
                openOperationFindForm(this, params, false);
            }, 0);
        }
    }

    selectOperationFind (rows) {
        // this.findFormLoaded.operationFindForm = false;
        if (rows && rows.length > 0 && rows[0] && rows[0].operationCode) {
            if (rows[0].appliesToMfg == 'T') {
                if (!this.opRecordedEdited) {
                    this.selectedStepCopy = angular.copy(this.selectedStep);
                }
                this.gridKey.operationCode = rows[0].operationCode;
                this.gridKey.operationDesc = rows[0].operationDesc;
                this.gridKey.launchExternalType = rows[0].launchExternalType;
                this.gridKey.reworkStep = rows[0].reworkStep;
                this.gridKey.opControlInspection = rows[0].opControlInspection;
                this.gridKey.opControlManufacturing = rows[0].opControlManufacturing;
                this.gridKey.opControlOsp = rows[0].opControlOsp;
                this.gridKey.opcodeRevision = rows[0].revision;
                this.gridKey.businessUnit = rows[0].businessUnit;

                // this.gridKey.fromHost = rows[0].opControlFromHost;
                // this.gridKey.hostOrganization = rows[0].hostOrganization;
                // this.gridKey.hostMrpType = rows[0].hostMrpType;
                this.gridKey.commonOperation = rows[0].commonOperation;
                this.gridKey.planNumber = rows[0].planNumber;
                this.gridKey.planRevision = rows[0].planRevision;
                this.opRecordedEdited = true;
                this.domain.recordEdited = true;
            } else {
                this.messageDialogBoxService.show(this.getVariMessage('OP_NOT_APPLICABLE_TO_MFG_PLAN'), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        }
    }

    fillRowOpCodeDesc (row) {
        for (let j = 0; j < this.operationCodes.length; j++) {
            if ((row.operationCode == this.operationCodes[j].operationCode) &&
                (row.planNumber == this.operationCodes[j].planNumber) &&
                (row.planRevision == this.operationCodes[j].planRevision)) {
                row.operationDesc = this.operationCodes[j].operationDesc;
                row.launchExternalType = this.operationCodes[j].launchExternalType;
                row.reworkStep = this.operationCodes[j].reworkStep;
                row.opControlInspection = this.operationCodes[j].opControlInspection;
                row.opControlManufacturing = this.operationCodes[j].opControlManufacturing;
                row.opControlOsp = this.operationCodes[j].opControlOsp;
                row.opcodeRevision = this.operationCodes[j].revision;
                row.businessUnit = this.operationCodes[j].businessUnit;

                // row.fromHost = this.operationCodes[j].opControlFromHost;
                // row.hostOrganization = this.operationCodes[j].hostOrganization;
                // row.hostMrpType = this.operationCodes[j].hostMrpType;
                row.commonOperation = this.operationCodes[j].commonOperation;
            }
        }
    }

    fillOpCodeDesc() {
        // if (this.opStepListGridData) {
        //     for (let i = 0; i < this.opStepListGridData.length ; i++) {
        //         this.fillRowOpCodeDesc(this.opStepListGridData[i]);
        //     }
        // }
    }

    workCenterFind(index) {
        if (this.allowUpdatingRoute()) {
            let datagrid = getGridInstance(this.gridListContainer);
            this.gridKey = datagrid.getKeyByRowIndex(index);
            if (this.opRecordedEdited) {
                if (this.selectedStep !== this.gridKey) {
                    return;
                }
            }
            this.selectedStepIndex = this.opStepListGridData.indexOf(this.gridKey);
            this.selectedStep = this.gridKey;
            self.domain.currentSelectedRoutingOperationStep = self.selectedStep;
            datagrid.selectRows(this.selectedStep, false);
            this.findFormLoaded.workCenterFindForm = true;
            this.$timeout(() => {
                openWorkCenterFindForm(this);
            }, 0);
        }
    }

    workCenterFindFormGridClickOK(data) {
        if (data && data.workCenter) {
            if (!this.opRecordedEdited) {
                this.selectedStepCopy = angular.copy(this.selectedStep);
            }
            this.gridKey.workCenter = data.workCenter;
            this.opRecordedEdited = true;
            this.domain.recordEdited = true;
        }
    }

    openDepartmentFind(index) {
        if (this.allowUpdatingRoute()) {
            let datagrid = getGridInstance(this.gridListContainer);
            this.gridKey = datagrid.getKeyByRowIndex(index);
            if (this.opRecordedEdited) {
                if (this.selectedStep !== this.gridKey) {
                    return;
                }
            }
            this.selectedStepIndex = this.opStepListGridData.indexOf(this.gridKey);
            this.selectedStep = this.gridKey;
            this.domain.currentSelectedRoutingOperationStep = this.selectedStep;
            datagrid.selectRows(this.selectedStep, false);
            this.findFormLoaded.departmentFindForm = true;
            this.$timeout(() => {
                openDepartmentFindForm(this);
            }, 0);
        }
    }

    departmentFindFormGridClickOK(rows) {
        if (rows != null && rows.length > 0) {
            if (!this.opRecordedEdited) {
                this.selectedStepCopy = angular.copy(this.selectedStep);
            }
            this.gridKey.deptCode = rows[0].deptCode;
            this.opRecordedEdited = true;
            this.domain.recordEdited = true;
        }
    }

    gapInAlternateGroupExists(currentPos, limit) {
        return (currentPos > 0 && currentPos + 1 < limit
            && this.opStepListGridData[currentPos + 1].alternateGrp && this.opStepListGridData[currentPos - 1].alternateGrp
            && this.opStepListGridData[currentPos].alternateGrp !== this.opStepListGridData[currentPos + 1].alternateGrp
            && this.opStepListGridData[currentPos - 1].alternateGrp === this.opStepListGridData[currentPos + 1].alternateGrp);
    }

    existAlternateGroupWithoutSeq(currentPos, limit) {
        if ((currentPos - 1) >= 0 &&
            (this.opStepListGridData[currentPos - 1].alternateGrp) != this.opStepListGridData[currentPos].alternateGrp) {
            for (let index = currentPos - 2 ; index >= 0; index--) {
                if (this.opStepListGridData[index].alternateGrp
                    && this.opStepListGridData[index].alternateGrp == this.opStepListGridData[currentPos].alternateGrp) {
                    return true;
                }
            }
        }

        if ((currentPos + 1) < limit &&
            (this.opStepListGridData[currentPos + 1].alternateGrp) != this.opStepListGridData[currentPos].alternateGrp) {
            for (let index = currentPos + 2 ; index < limit; index++) {
                if (this.opStepListGridData[index].alternateGrp
                    && this.opStepListGridData[index].alternateGrp == this.opStepListGridData[currentPos].alternateGrp) {
                    return true;
                }
            }
        }
    }

    opStepListValid(data, applyingStepList) {
        let isValid = true;
        let errorMessage = applyingStepList ?
            'APPLYING_OP_STEP_ALT_GRP_BREAKS_SEQUENCE'
            :
            this.opNewRecord ? 'INSERTION_OP_STEP_ALT_GRP_BREAKS_SEQUENCE' : 'EDITING_OP_STEP_ALT_GRP_BREAKS_SEQUENCE';

        let currentPos = this.opStepListGridData
            .findIndex(row => row.stepOrder === data.stepOrder
                                        && row.stepOrderSub === data.stepOrderSub && row.businessUnit === data.businessUnit);

        if (this.gapInAlternateGroupExists(currentPos, this.opStepListGridData.length)) {
            isValid = false;
            this.messageDialogBoxService.show(this.getVariMessage(errorMessage).replace("%1%", data.alternateGrp),
                this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                focusGridCell(this.gridListContainer, currentPos, 'alternateGrp');
            });
        } else if (this.existAlternateGroupWithoutSeq(currentPos, this.opStepListGridData.length)) {
            isValid = false;
            errorMessage = 'APPLYING_OP_STEP_ALT_GRP_BREAKS_SEQUENCE';
            this.messageDialogBoxService.show(this.getVariMessage(errorMessage).replace("%1%", data.alternateGrp),
                this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                focusGridCell(this.gridListContainer, currentPos, 'alternateGrp');
            });
        }
        return isValid;
    }
}

export default MdManufacturingPlanRoutingOpStepController;
