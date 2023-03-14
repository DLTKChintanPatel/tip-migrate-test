// LINT_TAG 5F25E861B9A3CA60A5FCF695C7252A288A7A3652A7CDB1EE7A4CC8D78B16B3B4
'use strict';
import $log from 'hlog';
import SfeTestInspectController from '../sfetestinspect.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';
import { checkItemMasterControl } from '../../../common/itemMasterControlForm/itemMasterControlForm.controller';
import WorkOrderFindForm from '../../../common/workOrderFindForm/workOrderFindForm';
import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import lodash from 'lodash';
import { OnInit, OnDestroy, AfterViewInit } from '@angular/core';
import angular from 'angular';
import { ShopFloorExecutionCommonController } from '../../shopFloorExecutionCommon.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ShopFloorExecutionDomain } from '../../shopFloorExecution.domain';
import { ShopFloorExecutionService } from '../../shopFloorExecution.service';
import { SfeTestInspectListService } from './sfeTestInspectList.service';
import { TipGanttConfig } from '../../../tipBasicComponents/tip-gantt/tip-gantt.types';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { TestInspectListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/testInspectListRequestDTO.model';
import { MESSAGE_DIALOG_BOX } from '../../../common/enums-angular';

class SfeTestInspectListComponent extends ShopFloorExecutionCommonController implements OnInit, OnDestroy, AfterViewInit {
	sfeTestInspectionGridContainer: string;
	sfeListgridCanEdit: boolean;
	partOnHold: boolean;
	selectedPartNumber: any;
	selectedDescription: any;
	userHasSkillLevel: boolean;
	selectedPartOnHold: boolean;
	results: any;
	disabledMessage: any;
	sfeTestInspectionGridConfig: TipGanttConfig<any>;
	disableCreatetest: boolean;
	sfeTestInspectionGridData: import("c:/TipGit/iframe/src/sm_client/app/common/dataservice/dto/testInspectDTO.model").TestInspectDTO[];
	selectedOperationCode: string;
	selectedStepOrder: number;
	selectedStepOrderSub: number;

    constructor(shopFloorExecutiondomain: ShopFloorExecutionDomain, shopFloorExecutionService: ShopFloorExecutionService, 
		tipSharedService: TipSharedService, private sfeTestInspectListService: SfeTestInspectListService ) {

	super("sfeTestInspectList", shopFloorExecutiondomain, tipSharedService, shopFloorExecutionService);
        this.domain = shopFloorExecutiondomain;
    }
	ngOnInit(): void {
		super.onInit();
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


		if (!this.vari) {
			this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', () => {
				this.vari = this.dataService.returnLanguage();
				this.sfeTestInspectionGridConfig = this.getListGridConfig();
			});
		}
        
        this.activate();
        this.subscribeToEventQueueService(this.domain,'OPERATION_CHANGED',  ()  =>{
            $log.info( "sfeTestInspectList OPERATION_CHANGED" );
            this.operationSetup();
            this.activate();
        } );
	}
	ngOnDestroy(): void {
		super.onDestroy();
	}
	ngAfterViewInit(): void {
		if (this.vari) {
            this.sfeTestInspectionGridConfig = this.getListGridConfig();
        }
	}

    operationSetup(): void {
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

    getListGridConfig(): TipGridConfig<any> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.sfeTestInspectionGridContainer);   //Load default config from Grid Component
        gridConfig['columns'] = this.sfeTestInspectListService.getTestInspectListColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['editing'] =  {
            "mode": 'row'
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
            $.each(columns, function (index, col) { //! TODO Migrate Latter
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

    getGridAndData(): Promise<void> {
        if (this.domain.step) {
            if (this.domain.step.launchExternalType != 'S') {
                this.uiRouter.stateService.go('app.shopfloorexecution.sfeinstructions');
                return Promise.resolve();
            }
            let parms: TestInspectListRequestDTO = {
                "workOrder":          this.domain.step.workOrder,
                "operationCode":      this.domain.step.operationCode,
                "stepOrder":          this.domain.step.stepOrder.toString(),
                "stepOrderSub":       this.domain.step.stepOrderSub.toString(),
                "businessUnit":       super.getUser().getUserData().businessUnit,
                "masterBusinessUnit": super.getUser().getUserData().masterBusinessUnit,
                "serials":            null,
                "loginid":            super.getUser().getUserData().loginId,
                "planNumber":         lodash.get(this.domain, "selectedWorkOrderData.planNumber", null),
                "planRevision":       lodash.get(this.domain, "selectedWorkOrderData.planRevision", null),
            };
            this.sfeTestInspectListService.getTestInspectionListing(parms)
                .subscribe(data => {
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
						this.showWarningMessageOk(this.warningMessage);
                    } else if (this.selectedPartOnHold) {
                        this.warningMessage = this.vari[0].PART_ON_HOLD_ITEM_MASTER;
                        angular.element('#warningMessYesNo').modal('show');
						this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.YESNO).then(res => {
							if(res == MESSAGE_DIALOG_BOX.YES) {
								checkItemMasterControl(this, this.selectedPartNumber, null, true); //! TODO Migrate Latter
							}
						})
                    }

                    if ((data.testInspectList && data.testInspectList.length === 0) && (!this.selectedPartOnHold) && !this.domain.sfeViewOnly) {
                        this.navToTestInspectDetail(data, false);
                    }

                    return (this.hasMoreThanOneRow(data.testInspectList)); //! TODO Migrate Latter
                });
        } else {
            this.uiRouter.stateService.go('app.shopfloorexecution.sfeinstructions');
            return Promise.resolve();
        }
    }
    modalContinue(): void {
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
