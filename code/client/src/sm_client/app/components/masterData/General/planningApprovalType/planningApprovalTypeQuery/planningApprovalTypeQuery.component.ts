// LINT_TAG C80852FC967359A08749C38B8B614BD8CBBF183C75133EBE19A573F11E744008
'use strict';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from '../../../../../services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { PlanningApprovalTypeDomain } from '../planningApprovalType.domain';
import { PlanningApprovalTypeCommonController } from '../planningApprovalTypeCommon.controller';
import { PlanningApprovalTypeQueryService } from './planningApprovalTypeQuery.service';
@Component({
    selector: "planning-approval-type-query",
    templateUrl: './planningApprovalTypeQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ],})
export class PlanningApprovalTypeQueryComponent extends PlanningApprovalTypeCommonController implements OnInit, OnDestroy {
    constructor(private planningApprovalTypeQueryService: PlanningApprovalTypeQueryService, planningApprovalTypeDomain: PlanningApprovalTypeDomain, navigationService: NavigationService, private messageDialogBoxService: MessageDialogBoxService, tipSharedService: TipSharedService, private router: Router) {
        super("planningApprovalTypeQuery", tipSharedService.navigationService, planningApprovalTypeDomain, tipSharedService);

        this.domain.setQueryModeBtnState();
    }

    ngOnInit(): void {
        super.onInit();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        this.domain.resetQueryModel();
    }

    checkBoxToggled($event) {
        triStateCheckBoxToggled($event)
    }

    queryData() {
        let params = {
            "approvalType": this.domain.queryModel.approvalType,
            "description": this.domain.queryModel.approvalDesc,
            "approvalGroup": this.domain.queryModel.approvalGroup,
            "requireCompleteCm": (this.domain.queryModel.requireCompleteCm != null && this.domain.queryModel.requireCompleteCm != undefined) ? (this.domain.queryModel.requireCompleteCm == true ? "T" : "F") : null,
            "active": this.domain.queryModel.active,
            "businessUnit": this.userData.businessUnit,
            "queryLbu": this.domain.queryModel.usingChildren
        };

        this.domain.isActiveQuery = this.domain.queryModel.active;

        this.planningApprovalTypeQueryService.getPlanningApprovalTypeList(params)
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    //Fresh Query, reset domain data
                    this.domain.gridData = [];
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;

                    //Assign domain data
                    if (data.approvalList != null) {
                        this.domain.gridData = data.approvalList;

                        //Initial, this will get changes when grid rendered
                        this.domain.currentRecordIndex = -1;
                        this.domain.currentSelectedRecord = {};
                    }

                    //Move to list
                    this.domain.formMode = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_BROWSE;
                    this.router.navigate([this.navigationService.getRouteForState('app.planningapprovaltype.planningapprovaltypelist')]));
                }
            });
    }
}
