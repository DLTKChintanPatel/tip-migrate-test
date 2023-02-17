// LINT_TAG A4854021B0007F384DD1E507C56E379A3E39BCEBC2CF85129BC576754DFB7637
'use strict';
import $log from 'hlog';
import SfeTestInspectController from '../sfetestinspect.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';
import { checkItemMasterControl } from '../../../common/itemMasterControlForm/itemMasterControlForm.controller';
import WorkOrderFindForm from '../../../common/workOrderFindForm/workOrderFindForm';
import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import lodash from 'lodash';

class SfeTestInspectListController extends SfeTestInspectController {
    constructor(sfeTestInspectListService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout, $compile) {
        super('sfeTestInspectList', dataService, shopfloorexecutiondomain, sfeTestInspectListService, $state, $stateParams, $q, $scope, $timeout, $compile);
        $log.info("sfeTestInspectList");
        this.$compile = $compile;
        this.location = $location;
        this.parentScope = $scope.$parent.$parent.vm;
        this.currentScope = $scope;
        this.tiService = sfeTestInspectListService;
        this.sfeTestInspectionGridContainer = 'sfeTestInspectionGridContainer';
        this.sfeListgridCanEdit = false;
        this.partOnHold = false;
        this.selectedPartNumber = null;
        this.selectedDescription = null;
        this.userHasSkillLevel = false;
        this.selectedPartOnHold = false;
        this.results = null;
        this.disabledMessage = null;
        this.operationSetup();
        var self = this;
        if (this.vari) {
            this.sfeTestInspectionGridConfig = this.getListGridConfig(this.vari);
        } else {
            $scope.$on('LANGUAGE_READY', function(event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.sfeTestInspectionGridConfig = self.getListGridConfig(self.vari);
            });
        }
        this.activate();

        $scope.$on( 'OPERATION_CHANGED', function ( ) {
            $log.info( "sfeTestInspectList OPERATION_CHANGED" );
            self.operationSetup();
            self.activate();
            // self.$state.go('app.shopfloorexecution.sfetestinspect.sfetestinspectlist', {}, { 'reload': true });
        } );

        this.$stateParams = $stateParams;
        $log.info("TestInspect Constructor for[", name, "]");
        $scope.$on('tip:logout', (event) => {
            $log.info("sfeTestInspectList tip:logout");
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
    }

    operationSetup() {
        this.domain.step = this.domain.currentOperationInfo.woOperationStepRecord;
        if (this.domain.current.gridResults) {
            this.domain.woInfo = this.domain.current.gridResults[this.domain.current.recordIndex];
        }
        this.domain.sfeOperation = this.domain.currentOperationInfo;
        if (this.domain.step && this.domain.step.operationStatus !== 'C') {
            if (this.domain.sfePwAdmin.shopFloorInspection == 'F') {
                this.disableCreatetest = true;
            } else {
                this.disableCreatetest = false;
            }
        } else {
            this.disableCreatetest = true;
        }

        if (this.domain.sfeViewOnly) {
            this.disableCreatetest = true;
        }
    }

    activate() {
        super.activate();
        this.getGridAndData()
            .then(hasMoreThanOne => {
                $log.info('TestInspectListController', hasMoreThanOne);
            });
    }

    getListGridConfig(vari) {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.tiService.getTestInspectListColumns(vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['editing'] =  {
            "mode": 'row'
        };
        gridConfig['bindingOptions'] =  {
            "dataSource":            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        gridConfig['paging'] = {
            "pageSize": 10
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            let self1 = this;
            $.each(columns, function (index, col) {
                if (col.dataField === 'operator') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.operator) {
                            container.append(`${options.data.operator} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.operator) {
                            container.append(self1.$compile(`<i class="glyphicon glyphicon-info-sign pull-right" style="right: 5px" ng-click="vm.drilldownCompletedBy(${options.rowIndex})"></i>`)(self1.currentScope));
                        }
                    };
                }
            });
        };
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        };
        return gridConfig;
    }

    getGridAndData() {
        if (this.domain.step) {
            if (this.domain.step.launchExternalType != 'S') {
                this.$state.go('app.shopfloorexecution.sfeinstructions');
                return Promise.resolve();
            }
            let parms = {
                "workOrder":          this.domain.step.workOrder,
                "operationCode":      this.domain.step.operationCode,
                "stepOrder":          this.domain.step.stepOrder,
                "stepOrderSub":       this.domain.step.stepOrderSub,
                "businessUnit":       super.getUser().getUserData().businessUnit,
                "masterBusinessUnit": super.getUser().getUserData().masterBusinessUnit,
                "serials":            null,
                "loginid":            super.getUser().getUserData().loginId,
                "planNumber":         lodash.get(this.domain, "selectedWorkOrderData.planNumber", null),
                "planRevision":       lodash.get(this.domain, "selectedWorkOrderData.planRevision", null),
            };
            return this.tiService.getTestInspectionListing(parms)
                .then(data => {
                    $log.info('Received: ', data);
                    this.results = data;
                    this.sfeTestInspectionGridData = data.testInspectList;
                    this.selectedPartNumber = data.partNumber;
                    this.selectedDescription = data.partDescription;
                    this.selectedPartOnHold = data.partIsOnHold;
                    this.userHasSkillLevel = data.userHasSkillLevel;
                    this.selectedOperationCode = this.domain.step.operationCode;
                    this.selectedStepOrder = this.domain.step.stepOrder;
                    this.selectedStepOrderSub = this.domain.step.stepOrderSub;

                    if (!this.userHasSkillLevel
                        && !this.domain.currentOperationInfo.hasBeenOverridden
                        && this.domain.currentOperationInfo.woOperationStepRecord.operationStatus != "C") {
                        this.warningMessage = this.vari[0].SKILL_REQ_1 + this.selectedOperationCode + this.vari[0].SKILL_REQ_2 + this.selectedStepOrder + this.vari[0].SKILL_REQ_3 + this.selectedStepOrderSub + this.vari[0].SKILL_REQ_4;
                        angular.element('#warningMess').modal('show');
                    } else if (this.selectedPartOnHold) {
                        this.warningMessage = this.vari[0].PART_ON_HOLD_ITEM_MASTER;
                        angular.element('#warningMessYesNo').modal('show');
                    }

                    if ((data.testInspectList && data.testInspectList.length === 0) && (!this.selectedPartOnHold) && !this.domain.sfeViewOnly) {
                        this.navToTestInspectDetail(data, false);
                    }

                    return (this.hasMoreThanOneRow(data.testInspectList));
                });
        } else {
            this.$state.go('app.shopfloorexecution.sfeinstructions');
            return Promise.resolve();
        }
    }
    modalContinue() {
        // Allow user to click & view current Part Hold details
        checkItemMasterControl(this, this.selectedPartNumber, null, true);
    }

    navToTestInspectDetail(data, autoNavigated) {
        if (this.userData.businessUnitObj.gBusinessUnitExt.sfeClockOnAutoPrompt === "T" && this.userHasSkillLevel && !this.preventNonHostStepLaborCharging()) {
            if (this.domain.clockState) {
                //this.checkClockOn();this.checkClockOn();
                this.performClockOn();
            } else {
                this.checkClockOn();
                if (!this.skipCreatingTestInspect) {
                    this.createTestInspect();
                }
            }
        } else if (this.validateLessSerialNumerOnWorkOrder()) {
            this.createTestInspect();
        }
    }

    createTestInspect() {
        let parms = {};
        $log.info('navToTestInspectDetail');
        this.$state.go('app.shopfloorexecution.sfetestinspect.sfetestinspectcreate', { "data": parms });
    }

    checkClockOn () {
        this.skipCreatingTestInspect = false;
        if (!this.validateLessSerialNumerOnWorkOrder()) {
            this.skipCreatingTestInspect = true;
            return;
        }
        this.warningMessage = this.vari[0].BEGIN_CHARGING_FOR_OPERATION;
        angular.element( "#tiClockMessYesNo" ).modal( "show" );
    }

    tiClockOnWarningMessYes () {
        angular.element( "#tiClockMessYesNo" ).modal( "hide" );
        // this.openClockOnModal();
        this.initiateMultiClock();
        this.createTestInspect();
    }

    tiClockOnWarningMessNo () {
        angular.element( "#tiClockMessYesNo" ).modal( "hide" );
        this.createTestInspect();
    }

    checkMatchStep() {
        // Are we already clocked into this?
        return (this.domain.clockState.workOrder == this.domain.selectedWorkOrderData.workOrder
            && this.domain.clockState.operationCode == this.domain.currentOperationInfo.woOperationStepRecord.operationCode
            && this.domain.clockState.stepOrder == this.domain.currentOperationInfo.woOperationStepRecord.stepOrder
            && this.domain.clockState.stepOrderSub == this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub);
    }

    performClockOn () {
        if (!this.validateLessSerialNumerOnWorkOrder()) {
            return;
        }
        if ( this.domain.clockState && this.domain.clockState.transactType == "I" && !this.checkMatchStep() ) {
            //Already clokcked on to other operation
            let warningMessage = this.vari[0].CLOCK_OFF_WARNING_MSG;
            this.warningMessage = warningMessage.replace( "%1%", this.domain.clockState.operationCode );
            this.warningMessage = this.warningMessage.replace( "%2%", this.domain.clockState.stepOrder );
            this.warningMessage = this.warningMessage.replace( "%3%", this.domain.clockState.stepOrderSub );
            angular.element( "#tiAlreadyClockedOnModal" ).modal( "show" );
        } else if ( this.domain.clockState && this.domain.clockState.transactType == "I" && this.checkMatchStep() ) {
            //Already clokcked on to current operation
            this.createTestInspect();
        } else {
            //Not clokcked on to any operation
            this.checkClockOn();
        }
    }

    tiAlreadyClockedOnYes () {
        angular.element( "#tiAlreadyClockedOnModal" ).modal( "hide" );
        this.clockOnOrClockOff( false, true );
    }

    tiAlreadyClockedOnNo () {
        angular.element( "#tiAlreadyClockedOnModal" ).modal( "hide" );
        this.createTestInspect();
    }

    openClockOnModal () {
        this.laborType = "REG";
        this.isNcNumberDisabled = true;
        this.laborTypeDisable = false;
        if ( this.domain.sfeOperation.operation && this.domain.sfeOperation.operation.reworkStep == "T" ) {
            this.laborType = "REW";
            this.laborTypeDisable = true;
        }
        angular.element( "#tiClockOnModal" ).modal( "show" );
    }

    tiClockOnClickCancel () {
        this.createTestInspect();
    }

    tiClockOnClickOk () {
        angular.element( "#tiClockOnModal" ).modal( "hide" );

        let currentOp = this.domain.sfeOperation;
        /*
        Badri : This is dead code. What are we doing here.
        TODO : Remove by 12/15/2018 if this commented block exists.
        Commenting this code since this.domain.woInfo is null in this case.
        let params = {
            "workOrder":    this.domain.woInfo.workOrder,
            "businessUnit": this.userData.businessUnit,
            "operation":    currentOp.woOperationStepRecord.operationCode,
            "stepOrder":    currentOp.woOperationStepRecord.stepOrder,
            "subStepOrder": currentOp.woOperationStepRecord.stepOrderSub,
            "controlMfg":   currentOp.operation.opControlManufacturing
        };
        */
        this.clockOnOrClockOff( true );
    }

    clockOnOrClockOff ( clockOn, clockOffPreviousBeforeClockOnCurrent ) {
        let workOrder = clockOn ? this.domain.woInfo.workOrder : this.domain.clockState.workOrder;
        let stepOrder = clockOn ? (this.domain.step ? this.domain.step.stepOrder : 0) : this.domain.clockState.stepOrder;
        let stepOrderSub = clockOn ? (this.domain.step ? this.domain.step.stepOrderSub : 0) : this.domain.clockState.stepOrderSub;
        let workCenter = clockOn ? (this.domain.step ? this.domain.step.workCenter : 0) : this.domain.clockState.workCenter;
        let deptNum = clockOn ? (this.domain.step ? this.domain.step.deptCode : null) : this.domain.clockState.deptNum;
        let operationCode = clockOn ? (this.domain.step ? this.domain.step.operationCode : null) : this.domain.clockState.operationCode;
        let operationStatus = clockOn ? (this.domain.step ? this.domain.step.operationStatus : null) : this.domain.clockState.operationStatus;
        if ( this.domain.woInfo && workOrder && this.domain.step && operationCode ) {
            let sfeClock = {
                "clockSn":        0,
                "loginid":        this.userData.loginId,
                "workOrder":      workOrder,
                "operationCode":  operationCode,
                "transactType":   clockOn == true ? "I" : "O",
                "stepOrder":      stepOrder,
                "stepOrderSub":   stepOrderSub,
                "workCenter":     workCenter,
                "clockInOutTime": null,
                "businessUnit":   this.userData.businessUnit,
                "laborType":      this.laborType,
                "rejectDocument": this.ncNumber,
                "deptNum":        deptNum
            };
            let gWorkOrderStep = {
                "workOrder":       workOrder,
                "operationStatus": operationStatus,
                "whoModifiedStep": this.userData.loginId,
                "stepOrder":       stepOrder,
                "stepOrderSub":    stepOrderSub,
                "businessUnit":    this.userData.businessUnit,
                "routeRev":        this.domain.step.routeRev ? this.domain.step.routeRev : 0,
                "mfgQty":          null,
                "partNumber":      this.domain.woInfo.partNumber,
                "operationCode":   operationCode
            };
            let params = {
                "sfeClock":       sfeClock,
                "gWorkOrderStep": gWorkOrderStep
            };

            this.dataService.saveClockOnClockOffData( params ).then( data => {
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    if ( clockOn ) {
                        angular.element( "#tiClockOnModal" ).modal( "hide" );
                    }
                    // else
                    angular.element( "#warningMess" ).modal( "show" );
                } else {
                    if ( clockOn ) {
                        $log.info( "clocked on" );
                        this.clockOnActive = true;
                    } else {
                        $log.info( "clocked off" );
                        this.clockOnActive = false;
                    }
                    angular.element( "#tiClockOnModal" ).modal( "hide" );
                    this.getClockState();
                    this.updateSfeClockStateForCurrentSelectedOperationStep(this.domain.step, this);
                    if (clockOffPreviousBeforeClockOnCurrent) {
                        this.clockOnOrClockOff(true);
                    } else {
                        this.createTestInspect();
                    }
                    if (data.data.clockedOnOperationStatusChanged && data.data.clockedOnOperationStatus && ( data.data.clockedOnOperation == this.domain.currentOperationInfo.woOperationStepRecord.operationCode )) {
                        this.domain.currentOperationInfo.woOperationStepRecord.operationStatus = data.data.clockedOnOperationStatus;
                    }
                    // this.scope.$broadcast('LOAD_OPERATIONS');
                }
            } );
        }
    }

    getClockState () {
        let self = this;
        this.domain.clockStatePromise = this.dataService.getSfeClockState().then( data => {
            $log.info( 'getClockState: ', data );
            if ( data.data.message ) {
                self.warningMessage = data.data.message;
                angular.element( '#warningMess' ).modal( 'show' );
            } else {
                self.domain.clockState = data.data.clock;
            }
        } );
    }

    drilldownCompletedBy(index) {
        let datagrid = getGridInstance(this.sfeTestInspectionGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                    this.viewInfoDrilldown(data.operator, this.vari[0].COMPLETED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                }, 0);
            });
        }
    }
}
export default SfeTestInspectListController;
