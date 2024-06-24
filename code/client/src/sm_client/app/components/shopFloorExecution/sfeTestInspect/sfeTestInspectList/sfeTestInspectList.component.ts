// LINT_TAG 5F25E861B9A3CA60A5FCF695C7252A288A7A3652A7CDB1EE7A4CC8D78B16B3B4
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { OnInit, OnDestroy, AfterViewInit, ViewChild, Component } from '@angular/core';
import { ShopFloorExecutionCommonController } from '../../shopFloorExecutionCommon.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ShopFloorExecutionDomain } from '../../shopFloorExecution.domain';
import { ShopFloorExecutionService } from '../../shopFloorExecution.service';
import { SfeTestInspectListService } from './sfeTestInspectList.service';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { TestInspectListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/testInspectListRequestDTO.model';
import { MESSAGE_DIALOG_BOX } from '../../../common/enums-angular';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { SaveDataClockOnClockOffRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveDataClockOnClockOffRequestDTO.model';
import { SfeClock } from 'src/sm_client/app/common/dataservice/domain/sfeClock.model';
import { UpdateWorkOrderOperationStepsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/updateWorkOrderOperationStepsRequestDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { TestInspectDTO } from 'src/sm_client/app/common/dataservice/dto/testInspectDTO.model';
import { InfoDrillDownType } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { TipInfoDrilldownComponent } from '../../../common/tipInfoDrilldown/tipInfoDrilldown.component';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';

@Component({
    selector: 'sfe-test-inspect-list',
    templateUrl: './sfeTestInspectList.html'
})
export class SfeTestInspectListComponent extends ShopFloorExecutionCommonController implements OnInit, OnDestroy, AfterViewInit {
	sfeTestInspectionGridContainer: string;
	sfeListgridCanEdit: boolean;
	partOnHold: boolean;
	selectedPartNumber: any;
	selectedDescription: any;
	userHasSkillLevel: boolean;
	selectedPartOnHold: boolean;
	results: any;
	disabledMessage: any;
	sfeTestInspectionGridConfig: TipGridConfig<any>;
	disableCreatetest: boolean;
	sfeTestInspectionGridData: TestInspectDTO[];
	selectedOperationCode: string;
	selectedStepOrder: number;
	selectedStepOrderSub: number;
    skipCreatingTestInspect: any;
    laborType: string;
    isNcNumberDisabled: boolean;
    laborTypeDisable: boolean;
    ncNumber: any;
    infoDrillDown: LazyLoadedChildHelper<TipInfoDrilldownComponent> = new LazyLoadedChildHelper();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }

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
				this.vari = this.angularDataService.returnLanguage();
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
            "mode": 'row',
            "allowUpdating": this.sfeListgridCanEdit,
        };
        gridConfig['paging'] = {
            "pageSize": 10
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
            return firstValueFrom(this.sfeTestInspectListService.getTestInspectionListing(parms))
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
						this.showWarningMessageOk(this.warningMessage);
                    } else if (this.selectedPartOnHold) {
                        this.warningMessage = this.vari[0].PART_ON_HOLD_ITEM_MASTER;
						this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.YESNO).then(res => {
							if(res == MESSAGE_DIALOG_BOX.YES) {
                                // Allow user to click & view current Part Hold details
								this.domain.itemMasterControlFindFormComponent.loadComponent().then(element => {
                                    element.getItemMasterHold(this.selectedPartNumber, null, true); //! TODO Migrate Latter
                                });
							}
						})
                    }

                    if ((data.testInspectList && data.testInspectList.length === 0) && (!this.selectedPartOnHold) && !this.domain.sfeViewOnly) {
                        this.navToTestInspectDetail();
                    }

                    return (data.testInspectList.length > 1);
                });
        } else {
            this.uiRouter.stateService.go('app.shopfloorexecution.sfeinstructions');
            return Promise.resolve();
        }
    }

    navToTestInspectDetail(): void {
        if (this.userData.businessUnitObj.gBusinessUnitExt.sfeClockOnAutoPrompt === "T" && this.userHasSkillLevel && !this.preventNonHostStepLaborCharging()) {
            if (this.domain.clockState) {
                //this.checkClockOn();this.checkClockOn();
                this.performClockOn();
            } else {
                this.checkClockOn().then (() => {
                    if (!this.skipCreatingTestInspect) {
                        this.createTestInspect();
                    }
                });
            }
        } else if (this.validateLessSerialNumerOnWorkOrder()) {
            this.createTestInspect();
        }
    }

    createTestInspect(): void {
        let parms = {};
        $log.info('navToTestInspectDetail');
        this.uiRouter.stateService.go('app.shopfloorexecution.sfetestinspect.sfetestinspectcreate', { "data": parms });
    }

    checkClockOn(): Promise<void> {
        this.skipCreatingTestInspect = false;
        if (!this.validateLessSerialNumerOnWorkOrder()) {
            this.skipCreatingTestInspect = true;
            return Promise.resolve();
        }
        return this.initiateClockOn().then(res => {
            this.createTestInspect();
        });
    }

    viewInfoDrillDown(drilldownValue: any, caption: string, drilldownType: InfoDrillDownType) : void{
        if (!isNullOrEmpty(drilldownValue) && drilldownType != null) {
            let params = {
                "drilldownValue": drilldownValue,
                "businessUnit":   this.userData.businessUnit,
                "drilldownType":  drilldownType
            };
            this.infoDrillDown.loadComponent().then(element => {
                element.showInfoDrilldown(caption, params);
            })
        }
    }

}
