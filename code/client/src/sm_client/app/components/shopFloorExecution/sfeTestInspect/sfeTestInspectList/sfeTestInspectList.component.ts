'use strict';
import * as lodash from 'lodash';
import { OnInit, OnDestroy, AfterViewInit, Component, signal, effect, viewChild, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ShopFloorExecutionCommonController } from '../../shopFloorExecutionCommon.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ShopFloorExecutionDomain } from '../../shopFloorExecution.domain';
import { ShopFloorExecutionService } from '../../shopFloorExecution.service';
import { SfeTestInspectListService } from './sfeTestInspectList.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TestInspectListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/testInspectListRequestDTO.model';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { TestInspectDTO } from 'src/sm_client/app/common/dataservice/dto/testInspectDTO.model';
import { InfoDrillDownType } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { isNullOrEmpty, isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';

@Component({
    selector: 'sfe-test-inspect-list',
    templateUrl: './sfeTestInspectList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        TipInfoDrilldownComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class SfeTestInspectListComponent extends ShopFloorExecutionCommonController implements OnInit, OnDestroy, AfterViewInit {
	sfeTestInspectionGridContainer: string;
	sfeListgridCanEdit: boolean;
	partOnHold: boolean;
	selectedPartNumber: any;
	selectedDescription: any;
	userHasSkillLevel = signal<boolean>(false);
	selectedPartOnHold = signal<boolean>(false);
	results: any;
	disabledMessage: any;
	sfeTestInspectionGridConfig = signal<TipGridConfig<any> | null>(null);
	disableCreatetest = signal<boolean>(true);
	sfeTestInspectionGridData = signal<TestInspectDTO[]>([]);
	selectedOperationCode: string;
	selectedStepOrder: number;
	selectedStepOrderSub: number;
    skipCreatingTestInspect: any;
    laborType: string;
    isNcNumberDisabled: boolean;
    laborTypeDisable: boolean;
    ncNumber: any;
    infoDrillDown: LazyLoadedChildHelper<TipInfoDrilldownComponent> = new LazyLoadedChildHelper();
    infoDrillDownComponent = viewChild<TipInfoDrilldownComponent>(TipInfoDrilldownComponent);

    constructor(shopFloorExecutiondomain: ShopFloorExecutionDomain, shopFloorExecutionService: ShopFloorExecutionService, tipSharedService: TipSharedService, private sfeTestInspectListService: SfeTestInspectListService, router: Router) {

	super("sfeTestInspectList", shopFloorExecutiondomain, tipSharedService, shopFloorExecutionService, tipSharedService.navigationService, router);
        this.domain = shopFloorExecutiondomain;

        effect(() => {
            const component = this.infoDrillDownComponent();
            if (component) {
                this.infoDrillDown.componentSetter(component);
            }
        });
    }
	ngOnInit(): void {
		super.onInit();
		this.sfeTestInspectionGridContainer = 'sfeTestInspectionGridContainer';
        this.sfeListgridCanEdit = false;
        this.partOnHold = false;
        this.selectedPartNumber = null;
        this.selectedDescription = null;
        this.userHasSkillLevel.set(false);
        this.selectedPartOnHold.set(false);
        this.results = null;
        this.disabledMessage = null;
        this.operationSetup();

		if (isObjectNullOrEmpty(this.lang())) {
			this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', () => {
				this.sfeTestInspectionGridConfig.set(this.getListGridConfig());
			});
		}

        this.activate();
        this.subscribeToEventQueueService(this.domain,'OPERATION_CHANGED',  ()  =>{
            this.operationSetup();
            this.activate();
        } );
	}
	ngOnDestroy(): void {
		super.onDestroy();
	}
	ngAfterViewInit(): void {
		if (!isObjectNullOrEmpty(this.lang())) {
            this.sfeTestInspectionGridConfig.set(this.getListGridConfig());
        }
	}

    operationSetup(): void {
        this.domain.step = this.domain.currentOperationInfo.woOperationStepRecord;
        this.domain.sfeOperation = this.domain.currentOperationInfo;
        if (this.domain.step && this.domain.step.operationStatus !== 'C') {
            if (this.domain.sfePwAdmin.shopFloorInspection == 'F') {
                this.disableCreatetest.set(true);
            } else {
                this.disableCreatetest.set(false);
            }
        } else {
            this.disableCreatetest.set(true);
        }

        if (this.domain.sfeViewOnly()) {
            this.disableCreatetest.set(true);
        }
    }

    activate() {
        super.activate();
        this.getGridAndData();
    }

    getListGridConfig(): TipGridConfig<any> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.sfeTestInspectionGridContainer);   //Load default config from Grid Component
        gridConfig['columns'] = this.sfeTestInspectListService.getTestInspectListColumns(this.lang());
        gridConfig['columnAutoWidth'] = true;
        gridConfig['editing'] =  {
            "mode": 'row',
            "allowUpdating": this.sfeListgridCanEdit,
        };
        gridConfig['paging'] = {
            "pageSize": 10
        };
        return gridConfig;
    }

    getGridAndData() {
        if (this.domain.step) {
            if (this.domain.step.launchExternalType != 'S') {
                this.navigate(['/app/shopfloorexecution/sfeinstructions'], {});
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
                    this.results = data;
                    this.sfeTestInspectionGridData.set(data.testInspectList);
                    this.selectedPartNumber = data.partNumber;
                    this.selectedDescription = data.partDescription;
                    this.selectedPartOnHold.set(data.partIsOnHold);
                    this.userHasSkillLevel.set(data.userHasSkillLevel);
                    this.selectedOperationCode = this.domain.step.operationCode;
                    this.selectedStepOrder = this.domain.step.stepOrder;
                    this.selectedStepOrderSub = this.domain.step.stepOrderSub;

                    if (!this.userHasSkillLevel()
                        && !this.domain.currentOperationInfo.hasBeenOverridden
                        && this.domain.currentOperationInfo.woOperationStepRecord.operationStatus != "C") {
                        this.warningMessage.set(this.lang().SKILL_REQ_1 + this.selectedOperationCode + this.lang().SKILL_REQ_2 + this.selectedStepOrder + this.lang().SKILL_REQ_3 + this.selectedStepOrderSub + this.lang().SKILL_REQ_4);
						this.showWarningMessageOk(this.warningMessage());
                    } else if (this.selectedPartOnHold()) {
                        this.warningMessage.set(this.lang().PART_ON_HOLD_ITEM_MASTER);
						this.messageDialogBoxService.show(this.warningMessage(), MESSAGE_DIALOG_BOX.YESNO).then(res => {
							if(res == MESSAGE_DIALOG_BOX.YES) {
                                // Allow user to click & view current Part Hold details
								this.domain.itemMasterControlFindFormComponent.loadComponent().then(element => {
                                    element.getItemMasterHold(this.selectedPartNumber, null, true); //! TODO Migrate Latter
                                });
							}
						})
                    }

                    if ((data.testInspectList && data.testInspectList.length === 0) && (!this.selectedPartOnHold()) && !this.domain.sfeViewOnly()) {
                        this.navToTestInspectDetail();
                    }

                    return (data.testInspectList.length > 1);
                });
        } else {
            this.navigate(['/app/shopfloorexecution/sfeinstructions'], {});
            return Promise.resolve();
        }
    }

    navToTestInspectDetail(): void {
        if (this.userData.businessUnitObj.gBusinessUnitExt.sfeClockOnAutoPrompt === "T" && this.userHasSkillLevel() && !this.preventNonHostStepLaborCharging()) {
            if (this.domain.clockState) {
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
        this.navigate(['/app/shopfloorexecution/sfetestinspect/sfetestinspectcreate'], { "data": parms });
    }

    checkClockOn(): Promise<void> {
        this.skipCreatingTestInspect = false;
        if (!this.validateLessSerialNumerOnWorkOrder()) {
            this.skipCreatingTestInspect = true;
            return Promise.resolve();
        }
        return this.initiateClockOn();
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
