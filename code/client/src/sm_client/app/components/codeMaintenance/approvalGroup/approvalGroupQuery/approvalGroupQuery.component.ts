import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ApprGroupsRequestDTOMod, ApprovalGroupDomain } from "../approvalGroup.domain";
import { ApprovalGroupService } from "../approvalGroup.service";
import { ApprovalGroupCommonController } from "../approvalGroupCommon.controller";
import { ApprovalGroupQueryService } from "./approvalGroupQuery.service";
import { SupplierFindFormComponent, SupplierFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { triStateCheckBoxToggled } from "src/sm_client/app/utils/dxUtils/dxCheckboxUtils";
import { ApprGroupsRequestDTO } from "src/sm_client/app/common/dataservice/dto/apprGroupsRequestDTO.model";
import { TipTrimSpaceModule } from "src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module";

@Component({
    selector: 'approval-group-query',
	templateUrl: './approvalGroupQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        SupplierFindFormComponent,
        TipTrimSpaceModule
    ]
})
export class ApprovalGroupQueryComponent extends ApprovalGroupCommonController implements OnInit, OnDestroy {
   
    segmentName: string;
    appliesToOperation: string;
    appliesToNc: string;
    appliesToRi: string;

    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(element) {
        this.supplierFindForm.componentSetter(element);
    }

    constructor(public approvalGroupQueryService: ApprovalGroupQueryService, public domain: ApprovalGroupDomain, tipSharedService: TipSharedService, approvalGroupService: ApprovalGroupService, router: Router) {
        super("approvalgroupquery", approvalGroupService, domain, tipSharedService, router);
    }
    ngOnInit(): void {
        super.onInit();
        this.onConstructor();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor() {

        super.activate();
        this.initializeVariables();
        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
            this.vari = this.angularDataService.returnLanguage();
        });
        if (!this.tipSharedService.stateInfoService.getPreviousState().includes("/app/codemaintenance/approvalgroup")) {
            this.domain.clearQueryData();
        }
    }

    initializeVariables() {
        this.segmentName = "";
        this.appliesToOperation = undefined;
        this.appliesToNc = undefined;
        this.appliesToRi = undefined;
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = true;
        this.domain.saveDataDisable = true;
        this.domain.usingChildren = false;
    }

    performQuery() {
        let params: ApprGroupsRequestDTOMod = {
            "approvalGroup":     this.domain.queryData.approvalGroup,
            "groupName":         this.domain.queryData.groupName ? this.domain.queryData.groupName : "",
            "businessUnit":      this.userData.businessUnit,
            "forceLoginidUse":   this.domain.queryData.forceLoginidUse == true ? "T" : (this.domain.queryData.forceLoginidUse == false ? 'F' : this.domain.queryData.forceLoginidUse),
            "sendReminderEmail": this.domain.queryData.sendReminderEmail == true ? "T" : (this.domain.queryData.sendReminderEmail == false ? 'F' : this.domain.queryData.sendReminderEmail),
            "rstatus":           this.domain.active == true ? "A" : "I",
            "queryLbu":          this.domain.usingChildren,
            "supplierNumber":    this.domain.queryData.supplierNumber,
            "siteCode":          this.domain.queryData.siteCode
        };
        this.approvalGroupQueryService.findApprovalGroup(params).subscribe(data =>{
            // TODO: Fix hlog usage - $log.info("findApprovalGroup: ", data);
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.groupList) {
                    this.domain.approvalGroupGridData = data.groupList;
                } else {
                    this.domain.approvalGroupGridData = [];
                }
                this.domain.firstLoad = true;
                this.domain.currentSelectedRecord = {};
                this.navigate(['/app/codemaintenance/approvalgroup/approvalgrouplist']);
            }
        });
    }

    openSupplierFindForm() {
    
        this.supplierFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    supplierFindFormGridClickOK(rows: SupplierFindFormEvent) {
        this.clearSupplierAndSiteCode();
        let data = rows[0];
        if (data && data.supplierNumber) {
            this.domain.queryData.supplierNumber = data.supplierNumber;
            if (this.userData.businessUnitObj.activateSupplierBySiteCode == 'T') {
                this.domain.queryData.siteCode = data.siteCode;
            }
        }
    }

    clear() {
        this.domain.active = true;
        this.domain.usingChildren = false;
        this.domain.clearQueryData();
    }

    clearSupplierAndSiteCode() {
        this.domain.queryData.supplierNumber = null;
        this.domain.queryData.siteCode = null;
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}
