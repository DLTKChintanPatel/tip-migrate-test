// LINT_TAG 6CE9ED9737C1E76209C4AD08CF4E3E2D864485B7FB245B6CAA6936DC40B5B528
'use strict';
import mdRoutingController from '../mdRouting.controller';
import GridController from '../../../grid/grid.controller';
import { gridAddRow, getGridInstance, getToolBarConfig, initGridStateStoring, focusGridCell } from '../../../grid/grid.controller';
import { openMassUpdateWorkOrder } from './massUpdateWorkOrder/massUpdateWorkOrder.controller';
import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';
import { openWorkCenterFindForm } from '../../../common/workCenterFind/workCenterFind.controller';
import { openDepartmentFindForm } from '../../../common/departmentFindForm/departmentFindForm.controller';

import $log from 'hlog';
import lodash from 'lodash';

class mdRoutingOpStepController extends mdRoutingController {
    constructor ( dataService, mdroutingdomain, mdroutingOpStepservice, $state, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService ) {
        super( dataService, mdroutingdomain, mdroutingOpStepservice, $state, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService );
        this.domain = mdroutingdomain;
        this.$scope = $scope;
        this.$compile = $compile;
        this.$timeout = $timeout;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.mdRoutingOpStepService = mdroutingOpStepservice;
        this.vari = this.dataService.returnLanguage();
        this.operationCodes = [];
        this.getOperationCodes();
        this.findFormLoaded = {};

        this.opStepListGridData = [];
        this.gridListContainer = 'routingOpStepGridListContainer';
        this.opStepListGenericName = "routingOpStepListGenericName";

        if (this.domain.routingData && this.domain.routingData.operationSteps) {
            this.opStepListGridData = this.domain.routingData.operationSteps;
            this.fillOpCodeDesc();
        }
        this.domain.applyOrCancelShow = false;

        this.opRecordedEdited = false;
        this.opNewRecord = false;
        this.newRec = 0;
        this.continueModel = [];

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        let self = this;

        if (self.domain.routingData) {
            self.domain.isRouteReadOnly = (self.domain.routingData.routeCode &&
                                            self.domain.routingData.routeCode.planNumber &&
                                            self.domain.routingData.routeCode.planNumber > 0) || false;
        } else {
            self.domain.isRouteReadOnly = true;
        }

        if (self.userData.menuAccessMap.MDfrmRouting953.accessType == "V" || (self.domain.routingData && self.domain.routingData.routeCode && self.domain.routingData.routeCode.businessUnit != self.userData.businessUnit)) {
            self.domain.screenIsViewOnly = true;
        } else {
            self.domain.screenIsViewOnly = false;
        }

        self.forceNavigateToRouteTab = false;
        $scope.$on('ROUTING_CREATE', function(event, arg) {
            self.forceNavigateToRouteTab = true;
            self.navigateToRouteTab();
        });

        $scope.$on('ROUTING_CHANGED', function(event, arg) {
            self.domain.isRouteReadOnly = (self.domain.routingData.routeCode &&
                                            self.domain.routingData.routeCode.planNumber &&
                                            self.domain.routingData.routeCode.planNumber > 0) || false;
            if (self.userData.menuAccessMap.MDfrmRouting953.accessType == "V" || (self.domain.routingData && self.domain.routingData.routeCode && self.domain.routingData.routeCode.businessUnit != self.userData.businessUnit)) {
                self.domain.screenIsViewOnly = true;
            } else {
                self.domain.screenIsViewOnly = false;
            }
            self.opStepListGridData = self.domain.routingData.operationSteps;
            self.fillOpCodeDesc();
            let dataGrid = getGridInstance( self.gridListContainer );
            self.updateColumnEditOption(self, dataGrid);
            if (self.opStepListGridData.length > 0) {
                self.selectedStepIndex = 0;
                self.selectedStep = self.opStepListGridData[self.selectedStepIndex];
                self.opRecordedEdited = false;
                dataGrid.selectRows(self.selectedStep, false );
            }
            self.opRecordedEdited = false;
        });

        $scope.$on('$stateChangeStart', function(event, toState, toParams, fromState, fromParams) {
            if (self.domain.recordEdited && !self.forceNavigateToRouteTab) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#generalRoutingOpWarningModal').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        });

        $scope.$on( 'tip:logout', () => {
            $log.info("mdRoutingOpStep tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
    }

    updateColumnEditOption(self, dataGrid) {
        dataGrid.beginUpdate();
        dataGrid.columnOption( "stepOrder", "allowEditing", !self.domain.isRouteReadOnly );
        dataGrid.columnOption( "stepOrderDesc", "allowEditing", !self.domain.isRouteReadOnly );
        dataGrid.columnOption( "stepOrderSub", "allowEditing", !self.domain.isRouteReadOnly );
        dataGrid.columnOption( "launchExternalType", "allowEditing", !self.domain.isRouteReadOnly );
        dataGrid.columnOption( "opControlInspection", "allowEditing", !self.domain.isRouteReadOnly );
        dataGrid.columnOption( "opControlManufacturing", "allowEditing", !self.domain.isRouteReadOnly );
        dataGrid.columnOption( "opControlOsp", "allowEditing", !self.domain.isRouteReadOnly );
        dataGrid.columnOption( "deptCode", "allowEditing", !self.domain.isRouteReadOnly );
        dataGrid.columnOption( "workCenter", "allowEditing", !self.domain.isRouteReadOnly );
        dataGrid.columnOption( "reworkStep", "allowEditing", !self.domain.isRouteReadOnly );
        dataGrid.columnOption( "reworkType", "allowEditing", !self.domain.isRouteReadOnly );
        dataGrid.columnOption( "operationHours", "allowEditing", !self.domain.isRouteReadOnly );
        dataGrid.columnOption( "altOperation", "allowEditing", !self.domain.isRouteReadOnly );
        dataGrid.columnOption( "priorityOverrideType", "allowEditing", !self.domain.isRouteReadOnly );
        dataGrid.columnOption( "routingSequenceId", "allowEditing", !self.domain.isRouteReadOnly );
        dataGrid.columnOption( "alternateGrp", "allowEditing", !self.domain.isRouteReadOnly );
        dataGrid.columnOption( "operator", "allowEditing", !self.domain.isRouteReadOnly );

        // Enabling a readonly column is not automatically removing the readonly css style. Removing it manually.
        if (!self.domain.isRouteReadOnly) {
            // We tried to remove only readonly css from the column but unable to access other applied css.
            // As of now no other css is added to the column so we are removing all css along with readonly.
            dataGrid.columnOption( "stepOrder", "cssClass", "" );
            dataGrid.columnOption( "stepOrderDesc", "cssClass", "" );
            dataGrid.columnOption( "stepOrderSub", "cssClass", "" );
            dataGrid.columnOption( "launchExternalType", "cssClass", "" );
            dataGrid.columnOption( "opControlInspection", "cssClass", "" );
            dataGrid.columnOption( "opControlManufacturing", "cssClass", "" );
            dataGrid.columnOption( "opControlOsp", "cssClass", "" );
            dataGrid.columnOption( "deptCode", "cssClass", "" );
            dataGrid.columnOption( "workCenter", "cssClass", "" );
            dataGrid.columnOption( "reworkStep", "cssClass", "" );
            dataGrid.columnOption( "reworkType", "cssClass", "" );
            dataGrid.columnOption( "operationHours", "cssClass", "" );
            dataGrid.columnOption( "altOperation", "cssClass", "" );
            dataGrid.columnOption( "priorityOverrideType", "cssClass", "" );
            dataGrid.columnOption( "routingSequenceId", "cssClass", "" );
            dataGrid.columnOption( "alternateGrp", "cssClass", "" );
            dataGrid.columnOption( "operator", "cssClass", "" );
        }
        dataGrid.endUpdate();
    }

    canEditOpStep(self, data) {
        return !self.domain.alwEditRouteInspStepOnly || self.domain.allowedOpMethods.includes(lodash.get(data, "launchExternalType", ""));
    }

    addStepRelation() {
        if (this.selectedStep == null || this.saveStepRelation()) {
            var self = this;
            //this.domain.recordEdited = true;
            this.opRecordedEdited = true;
            this.opNewRecord = true;
            //gridAddRow(this.gridListContainer);
            let params = {
                "stepOrderSub":           1,
                "routeNumber":            self.domain.routingData.routeCode.routeNumber,
                "altOperation":           "N",
                "launchExternalType":     !self.domain.alwEditRouteInspStepOnly ? "N" : "I",
                "routingSequenceId":      self.domain.routingData.routeCode.routingSequenceId,
                "opControlInspection":    'F',
                "opControlManufacturing": 'F',
                "opControlOsp":           'F',
                "fromHost":               'F',
                "reworkStep":             'F',
                "operationCode":          "",
                "planNumber":             0,
                "planRevision":           0,
                "operator":               ""
            };
            this.selectedStepIndex = this.selectedStepIndex != null ? this.selectedStepIndex + 1 : this.opStepListGridData.length;
            if (this.selectedStepIndex > this.opStepListGridData.length) {
                this.selectedStepIndex = this.opStepListGridData.length;
            }
            this.opStepListGridData.splice(this.selectedStepIndex, 0, params);
            this.selectedStep = params;
            this.newRec = this.selectedStepIndex;
            let dataGrid = getGridInstance( this.gridListContainer );
            dataGrid.selectRowsByIndexes( this.selectedStepIndex );
        }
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

        if (this.domain.routingData.routeCode.planNumber === 0) {
            response = response && this.opStepListValid(data, applyingStepList);
        }

        return response;
    }

    saveStepRelation() {
        let success = false;
        if (this.RowValidation(this.selectedStep, false)) {
            this.opRecordedEdited = false;
            this.opNewRecord = false;
            this.newRec = this.selectedStepIndex;
            this.domain.applyOrCancelShow = true;
            success = true;
        }
        return success;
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

        this.opRecordedEdited = false;
        this.opNewRecord = false;
    }

    deleteStepRelation(confirm) {
        if (confirm) {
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
                this.domain.applyOrCancelShow = true;
            } else {
                this.domain.applyOrCancelShow = true;
            }
        } else {
            this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
            angular.element('#yesNoDeleteWarningModal').modal('show');
        }
    }

    applyRequest() {
        this.warningMessage = this.vari[0].APPLY_SESSION_CHANGES;
        this.continueModel = this.applyStepRelation;
        angular.element('#yesRoutingOpWarningModal').modal('show');
    }

    trueToT(obj) {
        obj.operationCode = obj.operationCode ? obj.operationCode.toUpperCase() :  obj.operationCode;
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
                "businessUnit":   this.userData.businessUnit,
                "isNew":          false,
                "routeCode":      this.domain.routingData.routeCode,
                "operationSteps": this.opStepListGridData
            };
            this.oldRouteCode = angular.copy(this.domain.routingData.routeCode);
            this.dataService.saveUpdateRouting(params)
                .then(data => {
                    $log.info('routingList: ', data);
                    if (data.data.message) {
                        this.warningMessage = data.data.message;
                        angular.element('#generalRoutingOpWarningModal').modal('show');
                    } else {
                        if (this.domain.newRecord == true) {
                            this.domain.routingList.push(data.data.routeCode);
                            this.domain.selectedRouting = data.data.routeCode;
                            this.domain.selectedRoutingIndex = (this.domain.routingList.length - 1);
                        } else {
                            this.domain.routingList[this.domain.selectedRoutingIndex] = data.data.routeCode;
                            this.domain.selectedRouting = data.data.routeCode;
                        }

                        this.domain.routingData = data.data;
                        this.opStepListGridData = data.data.operationSteps;
                        this.domain.newRecord = false;
                        this.domain.recordEdited = false;

                        for (let j = 0; j < this.opStepListGridData.length; j++) {
                            if (this.selectedStep.stepOrder == this.opStepListGridData[j].stepOrder) {
                                this.selectedStepIndex = j;
                            }
                        }
                        this.domain.applyOrCancelShow = false;
                        this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
                        this.fillOpCodeDesc();
                        this.openMassUpdate();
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
        this.domain.applyOrCancelShow = false;
        this.opRecordedEdited = false;
        this.cancelRouting();
    }

    getListGridConfigs () {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell',
        };
        gridConfig.bindingOptions = {
            "editing.allowUpdating": "vm.gridcanedit",
            "dataSource":            "vm.results"
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 && !self.newRec) {
                e.component.selectRowsByIndexes( 0 );
                self.selectedStepIndex = 0;
                self.selectedStep = self.opStepListGridData[self.selectedStepIndex];
            } else {
                e.component.selectRowsByIndexes( self.newRec );
            }
            e.component.columnOption("alternateGrp", "visible", self.domain.routingData.routeCode.planNumber === 0);
            e.component.columnOption("alternateGrp", "showInColumnChooser", self.domain.routingData.routeCode.planNumber === 0);
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (self.opRecordedEdited == false) {
                self.selectedStepIndex = self.opStepListGridData.indexOf(e.selectedRowsData[0]);
                self.selectedStep = self.opStepListGridData[self.selectedStepIndex];
            } else {
                e.component.selectRowsByIndexes( self.selectedStepIndex );
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };

        gridConfig.onInitNewRow = ( e ) => {
            e.data.stepOrderSub = 1;
            e.data.routingNumber = this.domain.routingData.routeCode.routingNumber;
            e.data.altOperation = "N";
            e.data.launchExternalType = !this.domain.alwEditRouteInspStepOnly ? "N" : "I";
            e.data.routingSequenceId = this.domain.routingData.routeCode.routingSequenceId;
            e.data.opControlInspection = 'F';
            e.data.opControlManufacturing = 'F';
            e.data.opControlOsp = 'F';
            e.data.fromHost = 'F';
        };

        gridConfig.onCellClick = ( e ) => {
            if (self.opRecordedEdited == false) {
                self.newRec = self.opStepListGridData.indexOf( e.data );
                e.component.selectRowsByIndexes( self.newRec );
            } else {
                e.cancel = true;
            }
            if (self.userData.consolidatedSecurityGroup.allowModifyAltOperation != 'T') {
                e.component.columnOption("altOperation", "allowEditing", false);
            } else {
                e.component.columnOption("altOperation", "allowEditing", true);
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
            if ((self.opRecordedEdited == true && index != self.selectedStepIndex) || self.domain.screenIsViewOnly) {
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
                    let dropDownList = [];
                    if (self.domain.alwEditRouteInspStepOnly) {
                        dropDownList = [
                            { "key": 'I', "value": 'I' },
                            { "key": 'S', "value": 'S' }
                        ];
                    } else {
                        dropDownList = [
                            { "key": 'N', "value": 'N' },
                            { "key": 'I', "value": 'I' },
                            { "key": 'S', "value": 'S' },
                            { "key": 'P', "value": 'P' },
                        ];
                    }
                    col.lookup = {
                        "dataSource":  dropDownList,
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                    col.cellTemplate = (container, options) => {
                        container.append(options.data.launchExternalType);
                        self.checkAndAddReadOnlyToCellTemplate(self, container, options, false);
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
                        let additionalCondition = self.domain.routingData.routeCode.planNumber === 0;
                        self.checkAndAddReadOnlyToCellTemplate(self, container, options, additionalCondition);
                    };
                }
                if ( col.dataField === 'operationCode' ) {
                    col.cellTemplate = (container, options) => {
                        container.append(`${options.data.operationCode}`);
                        if (!self.domain.screenIsViewOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openOperationFindForm(${options.rowIndex})"></i>`)(self.$scope));
                        }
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
                                    if (!self.opRecordedEdited) {
                                        self.selectedStepCopy = angular.copy(self.selectedStep);
                                    }
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    options.data.operationCode = e.value ? e.value.toUpperCase() : '';
                                    self.fillRowOpCodeDesc(options.data);
                                    self.opRecordedEdited = true;
                                }
                            });
                        let template = "";
                        if (!self.domain.screenIsViewOnly) {
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
                                style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openOperationFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                        }
                        cellElement.append(self.$compile(template)(self.$scope));
                    };
                }
                if ( col.dataField === 'deptCode' ) {
                    col.cellTemplate = (container, options) => {
                        container.append(options.data.deptCode);
                        self.checkAndAddReadOnlyToCellTemplate(self, container, options, false);
                        if (!self.domain.screenIsViewOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openDepartmentFind(${options.rowIndex})"></i>`)(self.Scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.deptCode,
                                "maxLength": 20,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "readOnly":       !self.canEditOpStep(self, options.data),
                                "onValueChanged": (e) => {
                                    if (!self.opRecordedEdited) {
                                        self.selectedStepCopy = angular.copy(self.selectedStep);
                                    }
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    options.data.deptCode = e.value ? e.value.toUpperCase() : '';
                                    self.opRecordedEdited = true;
                                }
                            });
                        let template = "";
                        if (!self.domain.screenIsViewOnly) {
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
                                style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openDepartmentFind(${options.rowIndex})">`;
                            template += `</i>`;
                        }
                        cellElement.append(self.$compile(template)(self.$scope));
                    };
                }
                if ( col.dataField === 'workCenter' ) {
                    col.cellTemplate = (container, options) => {
                        container.append(options.data.workCenter);
                        self.checkAndAddReadOnlyToCellTemplate(self, container, options, false);
                        if (!self.domain.screenIsViewOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.workCenterFind(${options.rowIndex})"></i>`)(self.Scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.workCenter,
                                "maxLength": 30,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "readOnly":       !self.canEditOpStep(self, options.data),
                                "onValueChanged": (e) => {
                                    if (!self.opRecordedEdited) {
                                        self.selectedStepCopy = angular.copy(self.selectedStep);
                                    }
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    options.data.workCenter = e.value ? e.value.toUpperCase() : '';
                                    self.opRecordedEdited = true;
                                }
                            });
                        let template = "";
                        if (!self.domain.screenIsViewOnly) {
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
                                style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.workCenterFind(${options.rowIndex})">`;
                            template += `</i>`;
                        }
                        cellElement.append(self.$compile(template)(self.$scope));
                    };
                }
                if (col.dataField === 'stepOrder') {
                    col.cellTemplate = (container, options) => {
                        container.append(options.data.stepOrder);
                        let additionalCondition = self.domain.routingData.routeCode.planNumber === 0 &&  options.data.alternateGrp;
                        self.checkAndAddReadOnlyToCellTemplate(self, container, options, additionalCondition);
                    };
                }
                if (col.dataField === 'stepOrderSub') {
                    col.cellTemplate = (container, options) => {
                        container.append(options.data.stepOrderSub);
                        let additionalCondition = self.domain.routingData.routeCode.planNumber === 0 &&  options.data.alternateGrp;
                        self.checkAndAddReadOnlyToCellTemplate(self, container, options, additionalCondition);
                    };
                }
                if (col.dataField === 'alternateGrp') {
                    col.cellTemplate = (container, options) => {
                        container.append(options.data.alternateGrp);
                        let additionalCondition = (self.domain.routingData.routeCode.planNumber === 0 && options.data.altOperation !== 'Y') || self.domain.routingData.routeCode.planNumber !== 0;
                        self.checkAndAddReadOnlyToCellTemplate(self, container, options, additionalCondition);
                    };
                }
                if (col.dataField === 'stepOrderDesc') {
                    col.cellTemplate = (container, options) => {
                        container.append(options.data.stepOrderDesc);
                        self.checkAndAddReadOnlyToCellTemplate(self, container, options, false);
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":          options.data.stepOrderDesc,
                                "maxLength":      60,
                                "readOnly":       !self.canEditOpStep(self, options.data),
                                "onValueChanged": (e) => {
                                    if (!self.opRecordedEdited) {
                                        self.selectedStepCopy = angular.copy(self.selectedStep);
                                    }
                                    options.setValue(e.value ? e.value : '');
                                    options.data.stepOrderDesc = e.value ? e.value : '';
                                    self.opRecordedEdited = true;
                                }
                            });
                    };
                }
                if (col.dataField === 'reworkType') {
                    col.cellTemplate = (container, options) => {
                        container.append(options.data.reworkType);
                        self.checkAndAddReadOnlyToCellTemplate(self, container, options, false);
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.reworkType,
                                "maxLength": 1,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "readOnly":       !self.canEditOpStep(self, options.data),
                                "onValueChanged": (e) => {
                                    if (!self.opRecordedEdited) {
                                        self.selectedStepCopy = angular.copy(self.selectedStep);
                                    }
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    options.data.reworkType = e.value ? e.value.toUpperCase() : '';
                                    self.opRecordedEdited = true;
                                }
                            });
                    };
                }
                if (col.dataField === 'operationHours') {
                    col.cellTemplate = (container, options) => {
                        container.append(options.data.operationHours);
                        self.checkAndAddReadOnlyToCellTemplate(self, container, options, false);
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":          options.data.operationHours,
                                "readOnly":       !self.canEditOpStep(self, options.data),
                                "onValueChanged": (e) => {
                                    if (!self.opRecordedEdited) {
                                        self.selectedStepCopy = angular.copy(self.selectedStep);
                                    }
                                    options.setValue(e.value ? e.value : '');
                                    options.data.operationHours = e.value ? e.value : '';
                                    self.opRecordedEdited = true;
                                },
                                "onKeyUp": (e) => {
                                    let validValue = self.makeValidFloatingPointData(e.event.target.value, 6, 4);
                                    e.event.target.value = validValue ? validValue : '';
                                    self.opRecordedEdited = true;
                                }
                            });
                    };
                }
                if (col.dataField === 'priorityOverrideType') {
                    col.cellTemplate = (container, options) => {
                        container.append(options.data.priorityOverrideType);
                        self.checkAndAddReadOnlyToCellTemplate(self, container, options, false);
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.priorityOverrideType,
                                "maxLength": 1,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "readOnly":       !self.canEditOpStep(self, options.data),
                                "onValueChanged": (e) => {
                                    if (!self.opRecordedEdited) {
                                        self.selectedStepCopy = angular.copy(self.selectedStep);
                                    }
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    options.data.priorityOverrideType = e.value ? e.value.toUpperCase() : '';
                                    self.opRecordedEdited = true;
                                }
                            });
                    };
                }
                if (col.dataField === 'routingSequenceId') {
                    col.cellTemplate = (container, options) => {
                        container.append(options.data.routingSequenceId);
                        self.checkAndAddReadOnlyToCellTemplate(self, container, options, false);
                    };
                }
            });
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );

            if ( e.parentType == 'dataRow' ) {
                let canEditStep = self.canEditOpStep(self, e.row.data);
                if ( e.dataField == 'launchExternalType' ) {
                    e.editorElement.addClass( "uppercase" );
                    e.editorOptions.readOnly = !canEditStep;
                    e.editorOptions.onValueChanged = function ( args ) {
                        if (!self.opRecordedEdited) {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.setValue(args.value.toUpperCase());
                        self.opRecordedEdited = true;
                    };
                } else if ( e.dataField == 'deptCode' ) {
                    e.editorElement.addClass( "uppercase" );
                    e.editorOptions.readOnly = !canEditStep;
                    e.editorOptions.onValueChanged = function ( args ) {
                        if (!self.opRecordedEdited) {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.setValue(args.value.toUpperCase());
                        self.opRecordedEdited = true;
                    };
                } else if ( e.dataField == 'workCenter' ) {
                    e.editorElement.addClass( "uppercase" );
                    e.editorOptions.readOnly = !canEditStep;
                    e.editorOptions.onValueChanged = function ( args ) {
                        if (!self.opRecordedEdited) {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        self.opRecordedEdited = true;
                        e.row.data.workCenter = args.value.toUpperCase();
                        let params = {
                            "workCenter":   e.row.data.workCenter,
                            "businessUnit": self.userData.businessUnit
                        };
                        self.dataService.findWorkCenterList(params).then(data =>{
                            if (data.data.message) {
                                self.warningMessage = data.data.message;
                                angular.element('#generalRoutingOpWarningModal').modal('show');
                            } else {
                                if (data.data.workCenterList && data.data.workCenterList.length > 0) {
                                    e.row.data.workCenterDesc = data.data.workCenterList[0].wcDesc;
                                } else {
                                    e.row.data.workCenterDesc = "";
                                }
                            }
                        });
                    };
                } else  {
                    e.editorOptions.onValueChanged = function ( args ) {
                        if (!self.opRecordedEdited) {
                            self.selectedStepCopy = angular.copy(self.selectedStep);
                        }
                        e.setValue(args.value);
                        self.opRecordedEdited = true;
                    };

                    if (e.dataField == "altOperation") {
                        e.editorOptions.readOnly = (self.domain.routingData.routeCode.planNumber === 0 && !!e.row.data.alternateGrp) || !canEditStep;
                    } else if ( e.dataField == 'stepOrder' ) {
                        e.editorOptions.readOnly = (self.domain.routingData.routeCode.planNumber === 0 && !!e.row.data.alternateGrp) || !canEditStep;
                    } else if ( e.dataField == 'stepOrderSub' ) {
                        e.editorOptions.readOnly = (self.domain.routingData.routeCode.planNumber === 0 && !!e.row.data.alternateGrp) || !canEditStep;
                    } else if ( e.dataField == 'alternateGrp' ) {
                        e.editorOptions.readOnly = (self.domain.routingData.routeCode.planNumber === 0 && e.row.data.altOperation !== 'Y') || self.domain.routingData.routeCode.planNumber != 0 || !canEditStep;
                    } else if ( e.dataField == 'stepOrderDesc' ) {
                        e.editorOptions.readOnly = !canEditStep;
                    } else if (e.dataField == 'opControlInspection') {
                        e.editorOptions.disabled = !canEditStep;
                    } else if (e.dataField == 'opControlManufacturing') {
                        e.editorOptions.disabled = !canEditStep;
                    } else if (e.dataField == 'opControlOsp') {
                        e.editorOptions.disabled = !canEditStep;
                    } else if (e.dataField == 'reworkStep') {
                        e.editorOptions.disabled = !canEditStep;
                    } else if (e.dataField == 'reworkType') {
                        e.editorOptions.readOnly = !canEditStep;
                    } else if (e.dataField == 'operationHours') {
                        e.editorOptions.readOnly = !canEditStep;
                    } else if (e.dataField == 'priorityOverrideType') {
                        e.editorOptions.readOnly = !canEditStep;
                    } else if (e.dataField == 'routingSequenceId') {
                        e.editorOptions.readOnly = !canEditStep;
                    }
                }
            }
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
            getToolBarConfig(e, self, self.gridListContainer, self.opStepListGenericName, self.gridConfigList, self.vari[0], null);
        };

        return gridConfig;
    }

    checkAndAddReadOnlyToCellTemplate(self, container, options, additionalCondition) {
        if (!self.canEditOpStep(self, options.data) || additionalCondition) {
            container.addClass('readonly');
        } else {
            container.removeClass('readonly');
        }
    }

    getOperationCodes() {
        let params = {
            "businessUnit": this.userData.businessUnit,
        };

        this.dataService.getRoutingOpCodes(params)
            .then(data => {
                $log.info('routingList: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalRoutingOpWarningModal').modal('show');
                } else {
                    this.operationCodes = data.data.operationList;
                    this.gridListConfig = this.getListGridConfigs();
                    this.fillOpCodeDesc();
                }
            });
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment":     'center',
                "dataField":     'stepOrder',
                "dataType":      'number',
                "caption":       lang.STEP_ORDER,
                "allowEditing":  !this.domain.isRouteReadOnly,
                "editorOptions": {
                    "max": 9999999999,
                    "min": -9999999999
                }
            },
            {
                "alignment":    'center',
                "dataField":    'stepOrderDesc',
                "caption":      lang.STEP_ORDER_DESCRIPTION,
                "allowEditing": !this.domain.isRouteReadOnly
            },
            {
                "alignment":     'center',
                "dataField":     'stepOrderSub',
                "dataType":      'number',
                "caption":       lang.SUB_STEP_ORDER,
                "allowEditing":  !this.domain.isRouteReadOnly,
                "editorOptions": {
                    "max": 9999999999,
                    "min": -9999999999
                }
            },
            {
                "alignment":    'center',
                "dataField":    'operationCode',
                "caption":      lang.OPERATION_CODE,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'operationDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'launchExternalType',
                "caption":      lang.OPERATION_METHOD,
                "allowEditing": !this.domain.isRouteReadOnly
            },
            {
                "alignment":          'center',
                "dataField":          'opControlInspection',
                "caption":            lang.INSPECTION,
                "allowEditing":       !this.domain.isRouteReadOnly,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlInspection == 'T' || data.opControlInspection == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    let newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                }
            },
            {
                "alignment":          'center',
                "dataField":          'opControlManufacturing',
                "caption":            lang.MANUFACTURING,
                "allowEditing":       !this.domain.isRouteReadOnly,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlManufacturing == 'T' || data.opControlManufacturing == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    let newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                }
            },
            {
                "alignment":          'center',
                "dataField":          'opControlOsp',
                "caption":            lang.OSP,
                "allowEditing":       !this.domain.isRouteReadOnly,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlOsp == 'T' || data.opControlOsp == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    let newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'deptCode',
                "caption":      lang.DEPARTMENT_CODE,
                "allowEditing": !this.domain.isRouteReadOnly
            },
            {
                "alignment":    'center',
                "dataField":    'workCenter',
                "caption":      lang.WORK_CENTER,
                "allowEditing": !this.domain.isRouteReadOnly
            },
            {
                "alignment":    'center',
                "dataField":    'workCenterDesc',
                "caption":      lang.WORK_CENTER_DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":          'center',
                "dataField":          'reworkStep',
                "caption":            lang.REWORK_STEP,
                "allowEditing":       !this.domain.isRouteReadOnly,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.reworkStep == 'T' || data.reworkStep == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":    'center',
                "dataField":    'reworkType',
                "caption":      lang.REWORK_TYPE,
                "allowEditing": !this.domain.isRouteReadOnly
            },
            {
                "alignment":    'center',
                "dataField":    'operationHours',
                "caption":      lang.OPERATION_HOURS,
                "allowEditing": !this.domain.isRouteReadOnly
            },
            {
                "alignment":    'center',
                "dataField":    'altOperation',
                "caption":      lang.ALTERNATE_OPERATION,
                "allowEditing": !this.domain.isRouteReadOnly
            },
            {
                "alignment":    'center',
                "dataField":    'priorityOverrideType',
                "caption":      lang.PRIORITY_OVERRIDE_TYPE,
                "allowEditing": !this.domain.isRouteReadOnly
            },
            {
                "alignment":    'center',
                "dataField":    'opcodeRevision',
                "caption":      lang.OPERATION_CODE_REVISION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":          'center',
                "dataField":          'fromHost',
                "caption":            lang.FROM_HOST,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.fromHost == 'T' || data.fromHost == true) ? true : false;
                    return cellvalue;
                },
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'hostMrpType',
                "caption":      lang.HOST_MRP_TYPE,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'hostOrganization',
                "caption":      lang.HOST_ORG,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'hostLastImportDate',
                "dataType":     'date',
                "caption":      lang.HOST_IMPORT_DATE,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'routeNumber',
                "caption":      lang.ROUTING_NUMBER,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'routingSequenceId',
                "caption":      lang.ROUTE_SEQ_ID,
                "allowEditing": !this.domain.isRouteReadOnly
            },
            {
                "alignment":     'center',
                "dataField":     'alternateGrp',
                "caption":       lang.ALTERNATE_GROUP,
                "allowEditing":  !this.domain.isRouteReadOnly,
                "dataType":      'number',
                "editorOptions": {
                    "max": 9999999999,
                    "min": -9999999999
                }
            },
            {
                "alignment":    'center',
                "dataField":    'operator',
                "caption":      lang.OPERATOR,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'goperationHistPk',
                "caption":      lang.PRIMARY_KEY_PK,
                "allowEditing": false,
                "dataType":     'number'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "allowEditing": false,
                "caption":      lang.BUSINESS_UNIT
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "allowEditing": false,
                "caption":      lang.ORIGINATING_BUSINESS_UNIT
            }
        ];
        return columns;
    }

    openMassUpdate() {
        openMassUpdateWorkOrder(this, this.oldRouteCode, this.domain.routingData.routeCode.routeRev, true);
    }

    openOperationFindForm(index) {
        if (this.domain.active) {
            let datagrid = getGridInstance(this.gridListContainer);
            this.gridKey = datagrid.getKeyByRowIndex(index);
            if (this.opRecordedEdited) {
                if (this.selectedStep !== this.gridKey) {
                    return;
                }
            }
            if (!this.canEditOpStep(this, this.gridKey)) {
                return;
            }
            this.selectedStepIndex = this.opStepListGridData.indexOf(this.gridKey);
            this.selectedStep = this.gridKey;
            datagrid.selectRows(this.selectedStep, false);
            this.findFormLoaded.operationFindForm = true;
            let params = {
                "unsetAll":        true,
                "fixedPlanNumber": true,
                "planNumber":      0
            };
            if (this.domain.alwEditRouteInspStepOnly) {
                params.launchExternalTypeList = this.domain.allowedOpMethods;
            }
            let self = this;
            this.$timeout(() => {
                openOperationFindForm(self, params, false);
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
            this.gridKey.launchExternalType = rows[0].launchExternalType;
            this.gridKey.reworkStep = rows[0].reworkStep;
            this.gridKey.opControlInspection = rows[0].opControlInspection;
            this.gridKey.opControlManufacturing = rows[0].opControlManufacturing;
            this.gridKey.opControlOsp = rows[0].opControlOsp;
            this.gridKey.operationDesc = rows[0].operationDesc;
            this.gridKey.businessUnit = this.userData.businessUnit;
            this.gridKey.opcodeRevision = rows[0].revision;
            this.gridKey.goperationHistPk = rows[0].goperationHistPk;
            this.opRecordedEdited = true;
            this.gridKey.origBusinessUnit = rows[0].businessUnit;
        }
    }

    fillRowOpCodeDesc (row, onlyDescription) {
        for (let j = 0; j < this.operationCodes.length ; j++) {
            if (row.operationCode == this.operationCodes[j].operationCode && row.origBusinessUnit == this.operationCodes[j].businessUnit) {
                row.operationDesc = this.operationCodes[j].operationDesc;
                if (!onlyDescription) {
                    row.launchExternalType = this.operationCodes[j].launchExternalType;
                    row.reworkStep = this.operationCodes[j].reworkStep;
                    row.opControlInspection = this.operationCodes[j].opControlInspection;
                    row.opControlManufacturing = this.operationCodes[j].opControlManufacturing;
                    row.opControlOsp = this.operationCodes[j].opControlOsp;
                    row.businessUnit = this.operationCodes[j].businessUnit;
                    row.goperationHistPk = this.operationCodes[j].goperationHistPk;
                }
                break;
            }
        }
    }

    fillOpCodeDesc() {
        if (this.opStepListGridData) {
            for (let i = 0; i < this.opStepListGridData.length ; i++) {
                this.fillRowOpCodeDesc(this.opStepListGridData[i], true);
            }
        }
    }

    workCenterFind(index) {
        if (this.domain.active) {
            let datagrid = getGridInstance(this.gridListContainer);
            this.gridKey = datagrid.getKeyByRowIndex(index);
            if (this.opRecordedEdited) {
                if (this.selectedStep !== this.gridKey) {
                    return;
                }
            }
            if (!this.canEditOpStep(this, this.gridKey)) {
                return;
            }
            this.selectedStepIndex = this.opStepListGridData.indexOf(this.gridKey);
            this.selectedStep = this.gridKey;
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
        }
    }

    openDepartmentFind(index) {
        if (this.domain.active) {
            let datagrid = getGridInstance(this.gridListContainer);
            this.gridKey = datagrid.getKeyByRowIndex(index);
            if (this.opRecordedEdited) {
                if (this.selectedStep !== this.gridKey) {
                    return;
                }
            }
            if (!this.canEditOpStep(this, this.gridKey)) {
                return;
            }
            this.selectedStepIndex = this.opStepListGridData.indexOf(this.gridKey);
            this.selectedStep = this.gridKey;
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
        }
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (this.opRecordedEdited || this.domain.applyOrCancelShow) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element('#generalRoutingOpWarningModal').modal('show');
                }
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
                doLogout = false;
                break;
        }
        return doLogout;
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

export default mdRoutingOpStepController;
