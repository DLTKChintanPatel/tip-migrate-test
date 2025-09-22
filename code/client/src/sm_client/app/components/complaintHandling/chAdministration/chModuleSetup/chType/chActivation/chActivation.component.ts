'use strict';
import { ChActivationService } from './chActivation.service';
import { ChTypeDomain } from '../chType.domain';
import { ChTypeService } from '../chType.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChTypeCommonController } from '../chTypeCommon.controller';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { NotificationTemplateFindFormComponent, NotificationTemplateFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.component';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import * as lodash from 'lodash';
import { ChBaseDTO } from 'src/sm_client/app/common/dataservice/dto/chBaseDTO.model';
import { AssigneeRecordDataDTO } from 'src/sm_client/app/common/dataservice/dto/assigneeRecordDataDTO.model';
import { ChTypeExt } from 'src/sm_client/app/common/dataservice/domain/chTypeExt.model';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';

interface ReassigneeFindFormSettings  {
    fromModuleScreen?: string;
    forceCloseOperationWhenNoData?: boolean;
    parentScope?: ChActivationComponent;
    approvalOnly?: boolean;
    showCCLoginFld?: boolean;
    parentType?: ChTypeExt;
}
@Component({
    selector: 'ch-activation',
    templateUrl: './chActivation.html',
    standalone: true,
    imports: [
        CommonModule,
        ReassigneeFindFormComponent,
        DxCheckBoxModule,
        FormsModule,
        GridComponent,
        NotificationTemplateFindFormComponent,
        LoginIdFindFormComponent
    ],    
})

export class ChActivationComponent extends ChTypeCommonController implements OnInit, OnDestroy{

    messageDialogBoxService: MessageDialogBoxService;
    loginIdFindFormFor: string;
    loginIdForCC: string;
    isTypeStyleStandard: boolean;
    moduleType: string;
    reassigneeFindFormSettings: ReassigneeFindFormSettings;

    loginIdFindFormComponent = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    reassigneeFindFormComponent = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    notificationTemplateFindFormComponent = new LazyLoadedChildHelper<NotificationTemplateFindFormComponent>();

    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindFormComponent.componentSetter(element);
    }
    @ViewChild(ReassigneeFindFormComponent) set reassigneeFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassigneeFindFormComponent.componentSetter(element);
    }
    @ViewChild(NotificationTemplateFindFormComponent) set notificationTemplateFindFormInit(element: NotificationTemplateFindFormComponent) {
        this.notificationTemplateFindFormComponent.componentSetter(element);
    }

    constructor(public chActivationService: ChActivationService, public domain: ChTypeDomain, public chTypeService: ChTypeService, public tipSharedService: TipSharedService, router: Router) {
        super("chActivation", domain, tipSharedService, router);
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }
    ngOnInit(): void {
        super.onInit();
        this.moduleType = 'CH';
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    openLoginIdFindForm(loginIdFindFormFor: string): void {
        this.loginIdFindFormFor = loginIdFindFormFor;
        this.loginIdFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        })
    }

    loginIdFindFormGridClickOK(selectedRows: LoginIdFindFormEvent): void {
        if (selectedRows && selectedRows[0] && selectedRows[0].loginId) {
            this.domain.currentSelectedRecord[this.loginIdFindFormFor] = selectedRows[0].loginId;
            this.dataModified();
        }
    }

    validateLoginId(field: string): void {
        if (this.domain.currentSelectedRecord[field]) {
            let params: ChBaseDTO = {
                "loginId": this.domain.currentSelectedRecord[field],
            };
            this.chActivationService.validateAssignToData(params, true).subscribe(result => {
                if (result.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(result.message), MESSAGE_DIALOG_BOX.OK);
                    this.domain.currentSelectedRecord[field] = lodash.cloneDeep(this.domain.currentSelectedRecordOriginalData[field]);
                }
            });
        }
    }

    openPersonApprovalGroupModal(loginIdForCC: string): void {
        this.loginIdForCC = loginIdForCC;
        this.reassigneeFindFormSettings = {
            fromModuleScreen: "LOGIN_OR_APPROVAL_GROUP",
            forceCloseOperationWhenNoData: false,
            parentScope: this,
            approvalOnly: false,
            showCCLoginFld: true,
        }
        this.reassigneeFindFormComponent.loadComponent().then(component => {
            component.showPersonApprovalFindForm(false);
        })
    }

    approvalGroupFindFormGridClickOK(selectedRows: AssigneeRecordDataDTO[]): void {
        if (selectedRows && selectedRows[0]) {
            if (selectedRows[0].apprGrp || selectedRows[0].description) {
                this.domain.currentSelectedRecord[this.loginIdForCC] = selectedRows[0].apprGrp;
                this.dataModified();
            } else if (selectedRows[0].loginId) {
                this.domain.currentSelectedRecord[this.loginIdForCC] = selectedRows[0].loginId;
                this.dataModified();
            }
        }
    }

    changedTypeStyle(): void {
        this.isTypeStyleStandard = this.domain.currentSelectedRecord.typeStyle == 'S';
        this.dataModified();
    }

    openNotificationTemplateFindForm(): void {
        this.notificationTemplateFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        })
    }

    notificationTemplateGridClickOK(template: NotificationTemplateFindFormEvent): void {
        if (!lodash.isEmpty(template)) {
            this.domain.currentSelectedRecord.chTypeExt.notiTempltReassigned = template.description;
            this.dataModified();
        }
    }
}
