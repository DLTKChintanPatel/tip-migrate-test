import { Router, RouterModule } from '@angular/router';
import { Component, Inject, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
// import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import { PlanningApprovalTypeDomain } from "./planningApprovalType.domain";
import { PlanningApprovalTypeService } from "./planningApprovalType.service";
import { PlanningApprovalTypeCommonController } from "./planningApprovalTypeCommon.controller";

@Component({
	selector: "planning-approval-type",
	templateUrl: "./planningApprovalType.html",
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],})
export class PlanningApprovalTypeComponent extends PlanningApprovalTypeCommonController  implements OnInit, OnDestroy {
    constructor(private planningApprovalTypeService: PlanningApprovalTypeService, planningApprovalTypeDomain: PlanningApprovalTypeDomain, navigationService: NavigationService, private messageDialogBoxService: MessageDialogBoxService, tipSharedService: TipSharedService, protected router: Router) {	
		super("planningApprovalType", navigationService, planningApprovalTypeDomain, tipSharedService, router);

        this.domain.resetDomain();
        this.domain.setUserData(this.userData);
    }
	ngOnInit(): void {
		super.onInit()
	}
	ngOnDestroy(): void {
		super.onDestroy()
	}

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.domain.currentSelectedRecord = this.domain.visibleItems[0];
        this.updateBtnStateAndSendBroadCast();
    }

    prevRecord() {
        let index = this.domain.currentRecordIndex - 1;
        this.domain.currentRecordIndex = index;
        this.domain.currentSelectedRecord = this.domain.visibleItems[index];
        this.updateBtnStateAndSendBroadCast();
    }

    nextRecord() {
        let index = this.domain.currentRecordIndex + 1;
        this.domain.currentRecordIndex = index;
        this.domain.currentSelectedRecord = this.domain.visibleItems[index];
        this.updateBtnStateAndSendBroadCast();
    }

    lastRecord() {
        let index = this.domain.visibleItems.length - 1;
        this.domain.currentRecordIndex = index;
        this.domain.currentSelectedRecord = this.domain.visibleItems[index];
        this.updateBtnStateAndSendBroadCast();
    }

    newRecord() {
        this.domain.setEditModeBtnState();
        this.domain.formMode = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_NEW;
        this.domain.dispatchEvent("APPROVAL_TYPE_ADD");
        this.router.navigate([this.navigationService.getRouteForState('app.planningapprovaltype.planningapprovaltypeformview')]);
    }

    deleteOrReactiveRecord(btnName) {
        let warningMessage;
        if (btnName == 'Delete') {
            warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        } else {
            warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
            warningMessage = warningMessage.replace("%1%", this.vari[0].PLANNING_APPROVAL_TYPE);
        }
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    const params = {
                        "businessUnit":    this.userData.businessUnit,
                        "plannApprTypePk": this.domain.currentSelectedRecord.gPlanningApprovalTypePk
                    };

                    this.planningApprovalTypeService
                        .deleteOrReactivateApprovalType(params).subscribe(response2 => {
                            if (response2.message) {
                                //DUPLICATE_RECORD_IN_OTHER_BU
                                let warningMessage = this.vari[0][response2.message];
                                warningMessage = warningMessage.replace("%1%", this.vari[0].PLANNING_APPROVAL_TYPE);
                                this.messageDialogBoxService.show(warningMessage,
                                    this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                this.domain.recordDeleted();
                                this.domain.dispatchEvent('APPROVAL_TYPE_DELETED');
                            }
                        });
                }
            });
    }

    acceptChange() {
        this.domain.dispatchEvent('APPROVAL_TYPE_ACCEPT');
    }
    cancelChange() {
        this.domain.dispatchEvent('APPROVAL_TYPE_CANCEL');
    }

    updateBtnStateAndSendBroadCast() {
        this.domain.setBrowseModeBtnState();
        this.domain.dispatchEvent('APPROVAL_TYPE_RECORD_CHANGED');
    }
}// Missing CommonModule export
