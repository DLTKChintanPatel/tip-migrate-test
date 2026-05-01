'use strict';

import { RouterModule } from '@angular/router';
import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, signal, viewChild } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { MdManufacturingPlanService } from './mdManufacturingPlan.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { MdManufacturingPlanDomain } from './mdManufacturingPlan.domain';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import * as lodash from 'lodash';
import { GRID_CONTAINERS_GENERIC_NAMES, LOCAL_STORAGE_KEYS } from 'src/sm_client/app/components/common/enums-angular';
import { hideModal, showModal } from '../../../utils/htmlComponentUtils';
import { ApplyPriorManufacturingPlanRequestDTO } from 'src/sm_client/app/common/dataservice/dto/applyPriorManufacturingPlanRequestDTO.model';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { map } from 'rxjs/operators';
import { RoutingDataResponseDTO } from 'src/sm_client/app/common/dataservice/dto/routingDataResponseDTO.model';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { SaveUpdateManufacturingPlanRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveUpdateManufacturingPlanRequestDTO.model';
import { FindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findForm.component';
import { triStateCheckBoxToggled } from '../../../utils/dxUtils/dxCheckboxUtils';
import { RoutingStepRelationResponseDTO } from 'src/sm_client/app/common/dataservice/dto/routingStepRelationResponseDTO.model';
import { MdManufacturingPlanCommonController } from './mdManufacturingPlanCommon.controller';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';

@Component({
	selector: 'md-manufacturing-plan',
    templateUrl: './mdManufacturingPlan.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        RouterModule,
        DxCheckBoxModule,
        GridComponent,
        FormsModule,
        WorkOrderFindFormComponent
    ]
})
export class MdManufacturingPlanComponent extends MdManufacturingPlanCommonController implements OnInit, OnDestroy {
    domain: MdManufacturingPlanDomain;
    angularDataService: AngularDataService;
    mdManufacturingPlanService: MdManufacturingPlanService;
    routingAccessType: string;
    hideRoutingTab = signal<boolean>(false);
    planAccessType:  any;
    tipSharedService: TipSharedService;
    printPlanHeader = signal<boolean>(true);
    printSumPlanApprovals = signal<boolean>(true);
    defaultSelectAll = signal<boolean>(false);
    printPlanApprovals = signal<boolean>(true);
    printSumRoutingList = signal<boolean>(true);
    printRoutingDetail = signal<boolean>(true);
    printOpCodeDetail = signal<boolean>(true);
    printSpecificInsDetail = signal<boolean>(true);
    isWasReport = signal<boolean>(false);
    routingData: RoutingStepRelationResponseDTO;
    messageDialogBoxService: any;
    mfgPlanGridHelper: GridHelper;
    mfgPlanReportGrid = viewChild.required<GridComponent>('mfgPlanReportGrid');
    workOrderFindFormComponent = viewChild.required<WorkOrderFindFormComponent>(WorkOrderFindFormComponent);
    findFormComponent = viewChild.required<FindFormComponent>(FindFormComponent);
    API_BASE_URL: any;

    constructor(mdManufacturingPlanService : MdManufacturingPlanService, angularDataService : AngularDataService,  mdManufacturingPlanDomain: MdManufacturingPlanDomain, navigationService: NavigationService, tipSharedService: TipSharedService, public notificationService: NotificationService, protected router: Router, private activatedRoute: ActivatedRoute) {
       super("mdmanufacturingplan", angularDataService, navigationService, mdManufacturingPlanDomain,  tipSharedService, router);
        this.domain = mdManufacturingPlanDomain;
       
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.mdManufacturingPlanService = mdManufacturingPlanService;
        // Fix Bug #2319898: Check SFE Routing permission for Manufacturing Plans (SFE module)
        // Manufacturing Plans are in SFE module, so routing tab should check SFE routing access (SFEfrmGRouting827)
        this.routingAccessType = this.userData.menuAccessMap.SFEfrmGRouting827 ? this.userData.menuAccessMap.SFEfrmGRouting827.accessType : "N";
        this.planAccessType = this.userData.menuAccessMap.SFEfrmManufacturingPlan822 ? this.userData.menuAccessMap.SFEfrmManufacturingPlan822.accessType : "N";
        this.hideRoutingTab.set(this.routingAccessType == "N");
        this.domain.allAttachmentBarComponents = [];
        this.tipSharedService = tipSharedService;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;

       // console.log("tipSharedService stateInfo", this.tipSharedService.stateInfoService.getPreviousState().name);
    }

    /**
     * Generic update function for report flag signals
     * Called from template when checkboxes change
     */
    updateReportFlag(flagName: string, value: boolean): void {
        this[flagName].set(value);
    }

    ngOnInit(): void {
        super.onInit();
        if (this.tipSharedService.stateInfoService.getPreviousState() != "/app/masterdata/mdmanufacturingplan") {
            this.domain.clear();
            this.domain.clearFlags();
            console.log("Inside the stateInfoService condition Here is the recordEdited", this.domain.recordEdited());
        }

        if (this.objectIsEmpty(this.domain.sfeSetup)) {
            this.getSfeSetup();
        }

        if (this.domain.planningTypeList.length == 0) {
            this.loadPlanningTypeList();
        }

        if (this.domain.planningApprovalTypeList.length == 0) {
            this.loadPlanningApprovalTypeList();
        }

        this.validateUnAuthorizedAccess("SFEfrmManufacturingPlan822");
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        const gridComponent = this.mfgPlanReportGrid();
        this.mfgPlanGridHelper = new GridHelper(this.angularDataService, this.domain.mfgPlanReportOpStepGridContainer, this.domain.mfgPlanReportOpStepGridGenericName, gridComponent.getGridInstance());
    }

    loadPlanningTypeList() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "rStatus":      'A'
        };
        this.mdManufacturingPlanService.getGPlanningTypeList(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
            } else {
                if (data?.gplanningTypeList) {
                    this.domain.planningTypeList = data.gplanningTypeList.map(item => {
                        if (item.isDefault == 'T') {
                            this.domain.defaultPlanningType = item.planningType;
                        }
                        return item.planningType;
                    });
                    this.domain.planningTypeList.sort();
                }
            }
        });
    }

    loadPlanningApprovalTypeList() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "active":       true
        };

        this.mdManufacturingPlanService.getPlanningApprovalTypeList(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
            } else {
                if (data.approvalList) {
                    this.domain.planningApprovalTypeList = data.approvalList.map(item => item.planningApprovalType);
                    this.domain.planningApprovalTypeList.sort();
                }
            }
        });
    }

    getSfeSetup() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
        };
        return this.angularDataService.getSFEPwAdmin(params).pipe(map(response => response.body ))
            .subscribe(data => {
                this.domain.sfeSetup = data.sfePwAdmin;
            });
    }

    showWarningMessage(msg, decision) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), decision);
    }

    //navigation
    prevRecord() {
        if (this.domain.manufacturingPlanListGridDataResult && this.domain.manufacturingPlanListGridDataResult.length > 1) {
            let currentRecordIndex = this.domain.manufacturingPlanListGridDataResult.findIndex(item => item.gManufacturingPlanPk == this.domain.currentSelectedRecord.gManufacturingPlanPk);
            if (currentRecordIndex > 0) {
                currentRecordIndex--;
                this.domain.currentRecordIndex.set(currentRecordIndex);
                this.setRecord();
            }
        }
    }

    nextRecord() {
        if (this.domain.manufacturingPlanListGridDataResult && this.domain.manufacturingPlanListGridDataResult.length > 1) {
            let currentRecordIndex = this.domain.manufacturingPlanListGridDataResult.findIndex(item => item.gManufacturingPlanPk == this.domain.currentSelectedRecord.gManufacturingPlanPk);
            if (currentRecordIndex < this.domain.manufacturingPlanListGridDataResult.length - 1) {
                currentRecordIndex++;
                this.domain.currentRecordIndex.set(currentRecordIndex);
                this.setRecord();
            }
        }
    }

    firstRecord() {
        if (this.domain.manufacturingPlanListGridDataResult && this.domain.manufacturingPlanListGridDataResult.length > 1) {
            let currentRecordIndex = 0;
            this.domain.currentRecordIndex.set(currentRecordIndex);
            this.setRecord();
        }
    }

    lastRecord() {
        if (this.domain.manufacturingPlanListGridDataResult && this.domain.manufacturingPlanListGridDataResult.length > 1) {
            let currentRecordIndex = this.domain.manufacturingPlanListGridDataResult.length - 1;
            this.domain.currentRecordIndex.set(currentRecordIndex);
            this.setRecord();
        }
    }

    setRecord() {
        if (this.domain?.currentSelectedRecord?.planNumber) {
            this.unsubscribeRecord(this.domain.currentSelectedRecord.planNumber, this.notificationService, this.domain);
        }
        this.domain.currentSelectedRecordOriginalData = this.domain.manufacturingPlanListGridDataResult.length > 0 ?
            this.domain.manufacturingPlanListGridDataResult[this.domain.currentRecordIndex()] : {};
        this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecordOriginalData);
        this.getManufacturingPlanRouteCodeData();
        // this.domain.latest = (this.domain.currentSelectedRecord.planRevision == this.domain.currentSelectedRecord.latestPlanRevision) ? true : false;
        this.getLatestManufacturingPlan(false, true);
        this.domain.isScreenReadOnly.set(this.checkScreenReadOnly());
    }

    allowPrev() {
        let currentRecordIndex;
        if (this.domain.manufacturingPlanListGridDataResult && this.domain.manufacturingPlanListGridDataResult.length && this.domain.currentSelectedRecord) {
            currentRecordIndex = this.domain.manufacturingPlanListGridDataResult.findIndex(item => item.gManufacturingPlanPk == this.domain.currentSelectedRecord.gManufacturingPlanPk);
            return !this.domain.recordEdited() && this.domain.manufacturingPlanListGridDataResult.length && currentRecordIndex != -1 && currentRecordIndex;
        } else {
            return false;
        }
    }

    allowNext() {
        let currentRecordIndex;
        if (this.domain.manufacturingPlanListGridDataResult && this.domain.manufacturingPlanListGridDataResult.length && this.domain.currentSelectedRecord) {
            currentRecordIndex = this.domain.manufacturingPlanListGridDataResult.findIndex(item => item.gManufacturingPlanPk == this.domain.currentSelectedRecord.gManufacturingPlanPk);
            return !this.domain.recordEdited() && this.domain.manufacturingPlanListGridDataResult.length && currentRecordIndex != -1 && currentRecordIndex != this.domain.manufacturingPlanListGridDataResult.length - 1;
        } else {
            return false;
        }
    }

    addNewRecord() {
        this.navigate(['/app/masterdata/mdmanufacturingplan/mdmanufacturingplanformview']).then(success => {
            if (success) {
                this.domain.recordEdited.set(true);
                this.domain.newRecord.set(true);
                this.domain.summeryChanges = [];
                this.getNewManufacturingPlanRecord();
                this.domain.dispatchEvent("MANUFACTURING_PLAN_RECORD_CHANGED");
            }
        });
    }

    getNewManufacturingPlanRecord() {
        this.domain.currentSelectedRecord = {
            "businessUnit":         this.userData.businessUnit,
            "rStatus":              'A',
            "planRevision":         1,
            "planApprovalStatus":   'NEW',
            "priorPlanOnHold":      'T',
            "priorPlanOnHoldValue": true,
            "planningType":         this.domain.defaultPlanningType,
            "routingRevision":      "NEW",  // TFS-2506384: Changed from mrpRouteRev
            "routeNumber":          1,
            "approvalMtsn":         0,
            "attachGrpAppr":        0,
            "shopFloorHeaderMtsn":  0

        };
    }

    saveChanges() {
        if (!this.domain.currentSelectedRecord.partNumber) {
            this.showWarningMessage('PARTNUM_REQUIRED', this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (!this.domain.currentSelectedRecord.partRevision) {
            this.showWarningMessage('PARTREV_REQUIRED', this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            // TFS-2506384: For DELTEK, validate Part Revision matches Routing Revision when saving existing records (after initial save)
            if (this.doesBuHaveDeltekInterfaceProfile() &&
                !this.domain.newRecord() &&
                this.domain.currentSelectedRecord.routingRevision &&
                this.domain.currentSelectedRecord.partRevision !== this.domain.currentSelectedRecord.routingRevision) {

                // Show PREVENT-UM-0003 message
                let message = this.getVariMessage('PART_REV_MISMATCH_WITH_ROUTING_REV_PREVENT')
                    .replace('%1%', this.domain.currentSelectedRecord.partRevision)
                    .replace('%2%', this.domain.currentSelectedRecord.routingRevision);

                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK)
                    .then(() => {
                        // Set focus back to Part Revision field
                        setTimeout(() => {
                            const partRevField = document.getElementById('partRevisionMfg');
                            if (partRevField) {
                                partRevField.focus();
                            }
                        }, 100);
                    });
                // Cancel save - do not dispatch save event
                return;
            }

            //! TODO - Migrate AttachmentBar
            // saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                this.domain.dispatchEvent("SAVE_MANUFACTURING_PLAN_RECORD_CHANGES");
            // });
        }
    }

    openDeleteConfirmModal() {
        let params = {
            "planningApprovalType": this.domain.currentSelectedRecord.planningApprovalType,
            "businessUnit":         this.userData.businessUnit,
        };

        let self = this;
        let planningApprovalRelationList: any[] = [];
        this.mdManufacturingPlanService.getApprovalGroupRelationList(params).subscribe(data => {
            if (data.gplanApprTypeApprGrpList) {
                planningApprovalRelationList = data.gplanApprTypeApprGrpList.map(relation => relation.approvalGroup);
            }
            let validateDeleteParams = {
                "loginId":                      this.userData.loginId,
                "businessUnit":                 this.userData.businessUnit,
                "planningApprovalRelationList": planningApprovalRelationList
            };
            this.mdManufacturingPlanService.validatePermissionToDelete(validateDeleteParams).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message);
                } else if (data.isValid === true) {
                    let warningMessage = this.lang().DELETE_RECORD_CONFIRM;
                    this.messageDialogBoxService.show(self.getVariMessage(warningMessage), self.enums.MESSAGE_DIALOG_BOX.YESNO)
                        .then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                self.deleteOrReactivateManufacturingPlanButtonClicked('I');
                            }
                        });
                } else {
                    let warningMessage = this.lang().USER_NOT_ALLOWED_TO_DELETE_MFG_PLAN;
                    this.messageDialogBoxService
                        .show(self.getVariMessage(warningMessage).replace("%1%", data.missingApprovalGroupList.join()),
                            self.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        });
    }

    deleteOrReactivateManufacturingPlanButtonClicked(rStatus) {
        if (rStatus === 'A') {
            this.messageDialogBoxService.show(this.getVariMessage("REACTIVATE_CONFIRM_MANUFACTURING_PLAN"), this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => { 
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateManufacturingPlan(rStatus);
                }
            });
        } else {
            this.deleteOrReactivateManufacturingPlan(rStatus);
        }
    }

    deleteOrReactivateManufacturingPlan(rStatus) {
        let params: SaveUpdateManufacturingPlanRequestDTO = {
            "manufacturingPlan": {
                ...this.domain.currentSelectedRecord,
                "rStatus": rStatus
            },
            "activateOrInactivate": true,
            "businessUnit":         this.domain.currentSelectedRecord.businessUnit
        };
        this.mdManufacturingPlanService.saveUpdateManufacturingPlan(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        let index = this.domain.manufacturingPlanListGridData.findIndex(item => item.gManufacturingPlanPk == this.domain.currentSelectedRecord.gManufacturingPlanPk);
        if (index != -1) {
            this.domain.manufacturingPlanListGridData.splice(index, 1);
        }

        index = this.domain.manufacturingPlanListGridDataResult.findIndex(item => item.gManufacturingPlanPk == this.domain.currentSelectedRecord.gManufacturingPlanPk);
        if (index != -1) {
            this.domain.manufacturingPlanListGridDataResult.splice(index, 1);
            if (index == this.domain.manufacturingPlanListGridDataResult.length) {
                index = this.domain.manufacturingPlanListGridDataResult.length == 0 ? -1 : 0;
            }
        }

        this.domain.currentRecordIndex.set(index);
        this.setRecord();
    }

    disabledCancelPlanRivision() {
        return this.objectIsEmpty(this.domain.currentSelectedRecord) || this.domain.currentSelectedRecord.planApprovalStatus == 'APPROVED'
        || !this.domain.currentSelectedRecord.planNumber || this.domain.currentSelectedRecord.planNumber == 0
        || !this.domain.ifMfgPlanLatest()
        || this.objectIsEmpty(this.domain.sfeSetup) || this.domain.sfeSetup.alwEditMfgPlan == 'F' || ( !!this.domain.currentSelectedRecord.planRevision && this.domain.currentSelectedRecord.planRevision == 1 )
        || this.planAccessType != 'E'
        || (this.domain.lockedSn != 0 || this.domain.lockedByOther);
    }

    disabledPriorReleasedPlan() {
        return this.objectIsEmpty(this.domain.currentSelectedRecord) || this.domain.currentSelectedRecord.planApprovalStatus == 'APPROVED'
        || !this.domain.currentSelectedRecord.planNumber || this.domain.currentSelectedRecord.planNumber == 0
        || this.domain.currentSelectedRecord.planRevision < 2 || this.domain.currentSelectedRecord.priorPlanOnHoldValue === 'T'
        || !this.domain.ifMfgPlanLatest()
        || this.objectIsEmpty(this.domain.sfeSetup) || this.domain.sfeSetup.alwPriorRlsPlan == 'F'
        || this.planAccessType != 'E';
    }

    disabledPriorReleasedPlanCheckbox() {
        return this.objectIsEmpty(this.domain.currentSelectedRecord)
            || this.domain.currentSelectedRecord.planRevision < 2 || this.domain.currentSelectedRecord.planApprovalStatus == 'APPROVED'
            || this.objectIsEmpty(this.domain.sfeSetup) || this.domain.sfeSetup.alwRmvHold == 'F' || !this.domain.ifMfgPlanLatest()
            || !this.isMfgPlanFormView();
    }

    disableMfgRoutingNumber() {
        return this.domain.isScreenReadOnly() || this.domain.currentSelectedRecord.planApprovalStatus != 'NEW' || !this.isMfgPlanFormView();
    }

    isMfgPlanFormView() {
        return this.router.url === '/app/masterdata/mdmanufacturingplan/mdmanufacturingplanformview';
    }

    canUpdatePlan() {
        return (!this.objectIsEmpty(this.domain.sfeSetup)
            && this.domain.sfeSetup.alwEditMfgPlan == 'T'
            && (!this.objectIsEmpty(this.domain.currentSelectedRecord))
            && this.domain.ifMfgPlanLatest()
            && this.domain.currentSelectedRecord.planApprovalStatus == "APPROVED"
            && this.planAccessType == 'E'
        );
    }

    async updatePlanClick() {
        const result = await this.messageDialogBoxService.show(
            this.getVariMessage(
              "YOU_ARE_ABOUT_TO_INCREMENT_THE_PLAN_REVISION_AND_CHANGE_THE_PLAN_APPROVAL_STATUS_TO_NEW_DO_YOU_WISH_TO_CONTINUE"
            ),
            this.enums.MESSAGE_DIALOG_BOX.YESNO
        );
        
        if (result == this.enums.MESSAGE_DIALOG_BOX.YES) {
            await this.getLatestManufacturingPlan();
            if (this.hasPlanRevisionOrApprovalStatusChanged()) {
                return;
            }
            this.updatePlanRevision().then(()=>{
                this.navigate(['/app/masterdata/mdmanufacturingplan/mdmanufacturingplanformview'], {});
            });
        }
    }

    updatePlanRevision() {
        this.lockRecord(this.domain.currentSelectedRecord.planNumber, this.domain);
        let params = {
            "planNumber":   this.domain.currentSelectedRecord.planNumber,
            "planRevision": this.domain.currentSelectedRecord.planRevision,
            "businessUnit": this.userData.businessUnit
        };
        return new Promise( resolve => { this.mdManufacturingPlanService.updateManufacturingPlanForMfg(params)
            .subscribe(data => {
                this.unlockRecord(this.domain.currentSelectedRecord.planNumber, this.domain);
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    data.manufacturingPlan.priorPlanOnHoldValue = data.manufacturingPlan.priorPlanOnHold === 'T' ? true : false;
                    this.domain.currentSelectedRecordOriginalData = data.manufacturingPlan;
                    this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecordOriginalData);
                    this.domain.latestManufacturingPlan = lodash.cloneDeep(this.domain.currentSelectedRecord);
                    this.domain.setDisableUpdatedPlanStatus(false);
                    let previousPlanIndex = this.domain.manufacturingPlanListGridData.findIndex(row => row.planNumber == this.domain.currentSelectedRecord.planNumber);
                    if (previousPlanIndex != -1) {
                        this.domain.manufacturingPlanListGridData.splice(previousPlanIndex, 1, this.domain.currentSelectedRecord);
                        this.domain.manufacturingPlanListGridDataResult.splice(previousPlanIndex, 1, this.domain.currentSelectedRecord);
                    } else {
                        this.domain.manufacturingPlanListGridData.push(this.domain.currentSelectedRecord);
                        this.domain.manufacturingPlanListGridDataResult.push(this.domain.currentSelectedRecord);
                    }
                    this.domain.dispatchEvent("MANUFACTURING_PLAN_RECORD_CHANGED");
                }
            });
    })
}
    async cancelPlanRevision() {
        const response = await this.showWarningMessage('CANCEL_PLAN_REVISION_WARNING_MESSAGE', this.enums.MESSAGE_DIALOG_BOX.YESNO);

        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
            let isPlanAssociatedRecordLocked = await this.getPlanAssociatedLockedRecordsStatus(this.domain.currentSelectedRecord.planNumber, this.domain.currentSelectedRecord.planRevision, this.domain.currentSelectedRecord.businessUnit, "CANCEL_PLAN_REVISION");
            if (isPlanAssociatedRecordLocked) {
                return;
            }
            await this.getLatestManufacturingPlan();
            if (this.hasPlanRevisionOrApprovalStatusChanged()) {
                return;
            }
            TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                this.domain.clearFlags();
                this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecordOriginalData);
                this.lockRecord(this.domain.currentSelectedRecord.planNumber, this.domain);
                let params = {
                    "manufacturingPlan": this.domain.currentSelectedRecord,
                    "businessUnit":      this.userData.businessUnit
                };

                this.mdManufacturingPlanService.cancelManufacturingPlanRevision(params).subscribe(data => {
                    this.unlockRecord(this.domain.currentSelectedRecord.planNumber, this.domain);
                    if (data.message) {
                        this.showWarningMessage(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.workOrderList) {
                            let message = this.getVariMessage('ROUTE_FROM_PRIOR_PLAN_REVISION_APPLIED_WO').replace('%1%', data.workOrderList.join(', '));
                            this.showWarningMessage(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                        this.domain.currentSelectedRecordOriginalData = data.manufacturingPlan;
                        this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecordOriginalData);
                        this.domain.latestManufacturingPlan = lodash.cloneDeep(this.domain.currentSelectedRecord);
                        this.domain.setDisableUpdatedPlanStatus(false);
                        let previousPlanIndex = this.domain.manufacturingPlanListGridData.findIndex(row => row.planNumber == this.domain.currentSelectedRecord.planNumber);
                        if (previousPlanIndex != -1) {
                            this.domain.manufacturingPlanListGridData.splice(previousPlanIndex, 1, this.domain.currentSelectedRecord);
                            this.domain.manufacturingPlanListGridDataResult.splice(previousPlanIndex, 1, this.domain.currentSelectedRecord);
                        } else {
                            this.domain.manufacturingPlanListGridData.push(this.domain.currentSelectedRecord);
                            this.domain.manufacturingPlanListGridDataResult.push(this.domain.currentSelectedRecord);
                        }
                        this.domain.dispatchEvent("MANUFACTURING_PLAN_RECORD_CHANGED");
                    }
                });
            });
        }
    }

    applyPriorReleasedPlan() {
        this.showWarningMessage("APPLY_PRIOR_RELEASED_PLAN_WARNING_MESSAGE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.openWorkOrderFindForm();
            }
        });
    }

    selectWorkOrderFind(selectedRows: WorkOrderFindFormEvent) {
        
        hideModal("#workorderfindform");
        let workOrders = [];
        if (selectedRows != null && selectedRows.length > 0) {
            workOrders = selectedRows.map(item => item.workOrder);
            let params: ApplyPriorManufacturingPlanRequestDTO = {
                "manufacturingPlan": this.domain.currentSelectedRecord,
                "businessUnit":      this.userData.businessUnit,
                "workOrders":        workOrders
            };

            this.mdManufacturingPlanService.applyPriorReleasedManufacturingPlan(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        } else {
            this.showWarningMessage(this.lang().SELECT_VALID_WORK_ORDERS, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    openWorkOrderFindForm() {
        let findForm = {
            "partNumber":          this.domain.currentSelectedRecord.partNumber,
            "disablePartNumber":   true,
            "partRevision":        this.domain.currentSelectedRecord.partRevision,
            "disablePartRevision": true,
            "alternate":           this.domain.currentSelectedRecord.alternate,
            "disableRouteNumber":  true,
            "routeNumber":         this.domain.currentSelectedRecord.routeNumber,
        };
       this.workOrderFindFormComponent().showFindForm(true, true, null, null, null, null, findForm);
    }

    isRecordChanged() {
        return this.domain.recordEdited() && !this.router.url.includes('/mdmanufacturingplanroutingopstep');
    }

    openAuditHistory() {
        this.domain.dispatchEvent("GET_MANUFACTURING_PLAN_AUDITS");
    }

    // Added not to change tabs but to warn user on create new who are trying to go to a differnt tab that they need to save first
    tabChange() {
        if (this.domain.newRecord() == true) {
            let warningMessage = this.lang().SAVE_DATA_WARNING;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    downloadManufacturingPlanReport() {
        if (this.validateRequestData()) {
            this.addFieldsToDownloadForm();
        }
        return;
    }

    validateRequestData() {
        let isValid = true;
        if (!this.userData.businessUnit) {
            isValid = false;
        }
        return isValid;
    }

    constructDownloadForm(reportType) {
        this.API_BASE_URL = this.angularDataService.getBaseApiUrl();
        var url = this.API_BASE_URL + "gd/get" + reportType;
        var form = document.createElement("form");
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        let allowPrint = this.addFieldsToDownloadForm();

        document.body.appendChild(form);

        return {
            form,
            allowPrint
        };
    }

    addFieldsToDownloadForm () {
        var params = this.prepParamsForReport();
        this.mdManufacturingPlanService.downloadMfgPlanReport(params).subscribe(result => {
            var contentDispositionHeader = result.headers.get('Content-Disposition');
            var fileName = contentDispositionHeader.split(';')[1].trim().split('=')[1].slice(1, -1);
            var file = new Blob([ result.body ], { "type": 'octet/stream' });
            let dllink = document.createElement('a');
            dllink.href = window.URL.createObjectURL(file);
            dllink.setAttribute("download", fileName);
            document.body.appendChild(dllink);
            dllink.click();
            document.body.removeChild(dllink);
            hideModal("#mfgPlanReportModal")
        });
    }

    prepParamsForReport() {
        let selectedRouteOpSteps = this.createOperationListForFilter();
        let params = {
            'planNumber':             this.domain.currentSelectedRecord.planNumber,
            'planRevision':           this.domain.currentSelectedRecord.planRevision,
            'businessUnit':           this.userData.businessUnit,
            'isWasReport':            this.isWasReport(),
            'printSpecificInsDetail': this.printSpecificInsDetail(),
            'printOpCodeDetail':      this.printOpCodeDetail(),
            'printRoutingDetail':     this.printRoutingDetail(),
            'printSumRoutingList':    this.printSumRoutingList(),
            'printPlanApprovals':     this.printPlanApprovals(),
            "printPlanHeader":        this.printPlanHeader(),
            "printSumPlanApprovals":  this.printSumPlanApprovals(),
            'selectedRouteOpSteps':   selectedRouteOpSteps ? selectedRouteOpSteps : null,
            'includeAttachments':     this.domain.includeAttachments,
            'includeGraphicImage':    this.domain.includeGraphicImage

        };
        return params;
    }

    isPlanTabActive() {
        return this.router.url === "/app/masterdata/mdmanufacturingplan/mdmanufacturingplanformview";
    }

    createOperationListForFilter() {
        if (!this.domain.selectedRouteOpSteps) {
            return null;
        }
        let operationList = this.domain.selectedRouteOpSteps.map((opStep)=>{
            return {
                "stepOrder":     opStep.stepOrder,
                "stepOrderSub":  opStep.stepOrderSub,
                "operationCode": opStep.operationCode
            };
        });
        return operationList;
    }

    resetReportPrintFlags() {
        this.isWasReport.set(false);
        this.printSpecificInsDetail.set(true);
        this.printOpCodeDetail.set(true);
        this.printRoutingDetail.set(true);
        this.printSumRoutingList.set(true);
        this.printPlanApprovals.set(true);
        this.domain.mfgPlanReportOpStepGridCanEdit.set(true);
        this.defaultSelectAll.set(true);
        this.domain.selectedRouteOpSteps = this.domain.mfgPlanReportOpStepGridData;
        this.printPlanHeader.set(true);
        this.printSumPlanApprovals.set(true);
    }

    refreshDataGridAndSelectAll() {
        let self = this;
        const gridComponent = this.mfgPlanReportGrid();
        let dataGrid = gridComponent.getGridInstance();
        if (dataGrid && self.domain.mfgPlanReportOpStepGridData) {
            dataGrid.selectAll();
            self.domain.selectedRouteOpSteps = self.domain.mfgPlanReportOpStepGridData;
        }

    }

    printMfgPlanReport() {
        this.domain.mfgPlanReportOpStepGridContainer = GRID_CONTAINERS_GENERIC_NAMES.MFG_PLAN_REPORT_OP_STEP_GRID_CONTAINER;
        this.domain.mfgPlanReportOpStepGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.MFG_PLAN_REPORT_OP_STEP_GRID_GENERIC_NAME;
        this.resetReportPrintFlags();
        this.domain.mfgPlanReportGridConfig = this.getMfgPlanReportGridConfig(this);
        showModal("#mfgPlanReportModal");
        setTimeout(() => {
            this.refreshDataGridAndSelectAll();
        }, 100);
    }

    getMfgPlanReportGridConfig(self) {
        let mfgPlanReportGridConfig = GridComponent.getGridDefaultConfig(this.domain.mfgPlanReportOpStepGridContainer);   //Load default config from Grid Component
        mfgPlanReportGridConfig['columns'] =  [
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   this.lang().STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   this.lang().SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderDesc',
                "caption":   this.lang().STEP_ORDER_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   this.lang().OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'altOperation',
                "caption":   this.lang().OPERATION_METHOD
            }
        ];
        mfgPlanReportGridConfig['height'] = 400;

        mfgPlanReportGridConfig['onSelectionChanged'] = (e) => {
            if (this.isWasReport()) {
                this.refreshDataGridAndSelectAll();
            } else {
                this.domain.selectedRouteOpSteps = e.selectedRowsData;
            }
        };
        mfgPlanReportGridConfig.selection = {
            "mode": 'multiple'
        };

        mfgPlanReportGridConfig['stateStoring'] = this.mfgPlanGridHelper.initGridStateStoring();
        mfgPlanReportGridConfig.toolbar = this.mfgPlanGridHelper.getToolBarConfig(mfgPlanReportGridConfig.columns);
    
        return mfgPlanReportGridConfig;
    }

    isWasButtonToggled() {
        if (this.isWasReport()) {
            this.refreshDataGridAndSelectAll();
        }
    }

    getManufacturingPlanRouteCodeData() {
        let params = {
            "planNumber":   this.domain.currentSelectedRecord.planNumber,
            "planRevision": this.domain.currentSelectedRecord.planRevision,
            "businessUnit": this.userData.businessUnit,
            "routeCode":    this.domain.currentSelectedRecord.routeCode
        };
        this.domain.mfgPlanReportOpStepGridData = [];
        if (params.planNumber && params.planRevision && params.businessUnit) {
            this.mdManufacturingPlanService.getManufacturingPlanRouteCode(params).subscribe(data=> {
                console.log(data);
                if (data.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (!data) {
                        data = {};
                    }
                    this.routingData = data;
                    this.loadRoutingOperationsData(this.routingData.gRouteCode);
                }
            });
        }
    }

    loadRoutingOperationsData(routeCode) {
        this.domain.mfgPlanReportOpStepGridData = [];
        if (!this.objectIsNullOrEmpty(routeCode)) {
            this.getRouteCodeData(routeCode).then(data => {
                if (data) {
                    this.domain.mfgPlanReportOpStepGridData = lodash.cloneDeep((data as RoutingDataResponseDTO).operationSteps);
                }
            });
        }
    }

    getRouteCodeData(routeData) {
        let params = {
            "businessUnit":      this.userData.businessUnit,
            "routeCode":         routeData.routeCode,
            "alternate":         routeData.alternate,
            "routingSequenceId": routeData.routingSequenceId,
            "auditTrailRevision": routeData.auditTrailRevision,  // TFS-2506384: Changed from routeRev to auditTrailRevision
            "routeNumber":       routeData.routeNumber,
            "planNumber":        routeData.planNumber,
            "planRevision":      routeData.planRevision,
            "routingRevision":   routeData.routingRevision,  // TFS-2506384: Changed from mrpRouteRev
            "rStatus":           "A"
        };
        return new Promise( resolve => { this.mdManufacturingPlanService.getRoutingData(params)
            .subscribe(data => {
                if (data.message) {
                    resolve(false);
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    resolve(data);
                }
            });
    })
}

    cancelTravelerReport() {
        hideModal("#travelerReportModal");
    // angular.element('#travelerReportModal').modal('hide');
    }

    attachmentValueChanged() {
        window.localStorage.setItem(LOCAL_STORAGE_KEYS.MFG_PLAN_REPORT_INCLUDE_ATTACHMENTS, this.domain.includeAttachments);
    }

    graphicImageValueChanged() {
        window.localStorage.setItem(LOCAL_STORAGE_KEYS.MFG_PLAN_REPORT_INCLUDE_HEADER_IMAGE, this.domain.includeGraphicImage);
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
       // this.recordChanged();
    }

    disableMfgPlanHeaderSelectedFields() {
        // Disable MRP Revision
        // Disable Alternate
        return this.domain.isScreenReadOnly()
        || !this.isMfgPlanFormView()
        || (this.domain.sfeSetup.alwEditMfgPlanHeader == 'F' && !this.domain.newRecord())
        || (this.domain.sfeSetup.alwEditMfgPlanHeader == 'T'
         && this.domain.currentSelectedRecord.planApprovalStatus != 'NEW');
    }


    // TFS-2506384: Disable Routing Revision field with DELTEK-specific logic
    disableRoutingRevisionField() {
        // For DELTEK interface: Read-only by default unless user has alwEditMfgPlanHeader permission
        if (this.doesBuHaveDeltekInterfaceProfile()) {
            return this.domain.isScreenReadOnly()
                || !this.isMfgPlanFormView()
                || this.domain.sfeSetup.alwEditMfgPlanHeader != 'T'
                || (this.domain.sfeSetup.alwEditMfgPlanHeader == 'T'
                && this.domain.currentSelectedRecord.planApprovalStatus != 'NEW');
        }
        // For non-DELTEK interface: Use standard header field logic
        return this.disableMfgPlanHeaderSelectedFields();
    }

    checkScreenReadOnly() {
        return this.domain.currentSelectedRecord.rStatus == 'I' || this.planAccessType != 'E';
    }

}

