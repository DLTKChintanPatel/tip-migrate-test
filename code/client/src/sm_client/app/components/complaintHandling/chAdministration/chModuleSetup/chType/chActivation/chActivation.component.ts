// LINT_TAG F1DD6513FF2CCBF70B25DB7349713057EF8B3BDE088D69CCE839FC67C1F041A5
'use strict';
import { ChActivationService } from './chActivation.service';
import { ChTypeDomain } from '../chType.domain';
import { ChTypeService } from '../chType.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { chTypeCommonController } from '../chTypeCommon.controller';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { ReassigneeFindFormComponent, ReassignFindFormPersonApprovalEvent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { NotificationTemplateFindFormComponent, NotificationTemplateFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.component';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import lodash from 'lodash';
import { ChBaseDTO } from 'src/sm_client/app/common/dataservice/dto/chBaseDTO.model';
import { AssigneeRecordDataDTO } from 'src/sm_client/app/common/dataservice/dto/assigneeRecordDataDTO.model';

@Component({
    selector: 'ch-activation',
    templateUrl: './chActivation.html'
})
export class ChActivationComponent extends chTypeCommonController implements OnInit, OnDestroy{
    chActivationService: ChActivationService;
    chTypeService: ChTypeService;
    messageDialogBoxService: MessageDialogBoxService;
    loginIdFindFormFor: string;
    loginIdForCC: string;
    isTypeStyleStandard: boolean;
    moduleType: string;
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

    constructor(chActivationService: ChActivationService, chTypeDomain: ChTypeDomain, chTypeService: ChTypeService, tipSharedService: TipSharedService) {
        super("chActivation", chTypeDomain, tipSharedService);
        this.chActivationService = chActivationService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.chTypeService = chTypeService;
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
        /* showModal('#loginIdQuery');
        openLoginIdFindForm(this); */
        this.loginIdFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        })
    }

    loginIdFindFormGridClickOK(selectedRows: LoginIdFindFormEvent): void {
        // angular.element('#loginIdQuery').modal('hide');
        // hideModal('#loginIdQuery');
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
                    let warningMessage = this.getVariMessage(result.message);
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    this.domain.currentSelectedRecord[field] = lodash.cloneDeep(this.domain.currentSelectedRecordOriginalData[field]);
                }
            });
        }
    }

    openPersonApprovalGroupModal(loginIdForCC: string): void {
        this.loginIdForCC = loginIdForCC;
        // showModal(#reassignModel);
        // openPersonApprovalGroupModal(this, 'LOGIN_OR_APPROVAL_GROUP');
        this.reassigneeFindFormComponent.loadComponent().then(component => {
            component.showPersonApprovalFindForm(false);
        })
    }

    approvalGroupFindFormGridClickOK(selectedRows: AssigneeRecordDataDTO[]): void {
        // hideModal('#reassignModel');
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
        this.isTypeStyleStandard = this.domain.currentSelectedRecord.typeStyle == 'S'; // never used
        this.dataModified();
    }

    openNotificationTemplateFindForm(): void {
        // openNotificationTemplateFindForm(this, 'CH');
        this.notificationTemplateFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        })
    }

    notificationTemplateGridClickOK(template: NotificationTemplateFindFormEvent): void {
        if (template) {
            this.domain.currentSelectedRecord.chTypeExt.notiTempltReassigned = template.description;
            this.dataModified();
        }
    }
}
