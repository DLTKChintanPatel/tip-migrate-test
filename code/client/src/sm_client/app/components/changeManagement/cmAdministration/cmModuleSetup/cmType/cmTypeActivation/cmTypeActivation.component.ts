// LINT_TAG 893F6136BEA8A74A2914586DFEC6A6856CCFD1088469CD183DAA6D490918ED6
'use strict';
import { OnInit, OnDestroy, ViewChild, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CmTypeDomain } from '../cmType.domain';
import { CmTypeService } from '../cmType.svc';
import { CmTypeCommonController } from '../cmTypeCommon.controller';
import { CmTypeActivationService } from './cmTypeActivation.svc';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';

@Component({
    selector: 'cm-type-activation',
	templateUrl: './cmTypeActivation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],    
})
export class CmTypeActivationComponent extends CmTypeCommonController implements OnInit, OnDestroy {
    cmStyleList: { value: string; label: string; }[];
    loginIdFindFormFor: string;
    assigneeFindFormFor: string;
    thisContext = this;
    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(element);
    }
    reassigneeFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    @ViewChild(ReassigneeFindFormComponent) set reassigneeFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassigneeFindForm.componentSetter(element);
    }

    constructor(public cmTypeActivationService: CmTypeActivationService, cmTypeDomain: CmTypeDomain, cmTypeService: CmTypeService, tipSharedService: TipSharedService) {
        super("cmTypeActivation", cmTypeDomain, cmTypeService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        this.initializeDataFields();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    initializeDataFields(): void {
        this.cmStyleList = [
            {
                "value": "documentManagementChangeRequest",
                "label": this.getVariMessage("DOCUMENT_MANAGEMENT_CHANGE_REQUEST")
            },
            {
                "value": "engineeringChangeRequest",
                "label": this.getVariMessage("ENGINEERING_CHANGE_REQUEST")
            },
            {
                "value": "manufacturingOrQualityChangeRequest",
                "label": this.getVariMessage("MANUFACTUING_OR_QUALITY_CHANGE_REQUEST")
            },
            {
                "value": "manufacturingPlanChangeRequest",
                "label": this.getVariMessage("MANUFACTURING_PLAN_CHANGE_REQUEST")
            },
            {
                "value": "standardChangeRequest",
                "label": this.getVariMessage("STANDARD_CHANGE_REQUEST")
            },
            {
                "value": "supplierChangeRequest",
                "label": this.getVariMessage("SUPPLIER_CHANGE_REQUEST")
            }
        ];
    }

    openLoginIdFindForm(loginIdFindFormFor: string): void {
        this.loginIdFindFormFor = loginIdFindFormFor;
        this.loginIdFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    loginIdFindFormGridClickOK(selectedRows: LoginIdFindFormEvent): void {
        if (selectedRows && selectedRows.length > 0 && selectedRows[0].loginId) {
            this.domain.currentSelectedRecord[this.loginIdFindFormFor] = selectedRows[0].loginId;
            this.dataModified();
        }
    }

    openAssigneeFind(assignFor: string): void {
        this.assigneeFindFormFor = assignFor;
        this.reassigneeFindForm.loadComponent().then(element => {
            element.showPersonApprovalFindForm();
        });
    }

    approvalGroupFindFormGridClickOK(newAssignee: string): void {
        this.domain.currentSelectedRecord[this.assigneeFindFormFor] = newAssignee;
        this.dataModified();
    }
}
