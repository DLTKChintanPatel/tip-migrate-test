'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import CaTypeCommonController from '../caTypeCommonController';
import { CaTypeActivationService } from './activation.service';
import { CaTypeService } from '../caType.service';
import { CaTypeDomain } from '../caType.domain';
import * as lodash from 'lodash';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { NotificationTemplateFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.component';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'activation',
    templateUrl: './activation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        NotificationTemplateFindFormComponent,
        LoginIdFindFormComponent,
        ReassigneeFindFormComponent,
        TipAttributeDirectivesModule
    ],
})
export class CaTypeActivation extends CaTypeCommonController implements OnInit, OnDestroy {
    caTypeActivationService: CaTypeActivationService;
    caTypeService: CaTypeService;
    domain: CaTypeDomain;
    angularDataService: AngularDataService;
    isTypeStyleStandard: boolean;
    loginIdFindFormFor: any;
    assigneeFindFor: any;
    moduleType: string;

    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;
    @ViewChild(NotificationTemplateFindFormComponent) notificationTemplateFindForm: NotificationTemplateFindFormComponent;
    @ViewChild(ReassigneeFindFormComponent) reassigneeFindForm: ReassigneeFindFormComponent;

    constructor(caTypeActivationService: CaTypeActivationService,
        caTypeDomain: CaTypeDomain, caTypeService: CaTypeService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("activation", caTypeService, caTypeDomain, navigationService, tipSharedService, router);
        this.caTypeActivationService = caTypeActivationService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = caTypeDomain;
        this.isTypeStyleStandard = this.domain.currentSelectedRecord.typeStyle == 'S';

    }

    ngOnInit(): void {
        super.onInit();
        this.moduleType = 'CA';
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    openAssigneeFind(assignFor: string) {
        this.assigneeFindFor = assignFor;
        this.reassigneeFindForm.showPersonApprovalFindForm();
    }

    approvalGroupFindFormGridClickOK(newAssignee: string) {
        this.domain.currentSelectedRecord[this.assigneeFindFor] = newAssignee;
        this.dataModified();
    }

    openLoginIdFindForm(loginIdFindFormFor: string) {
        this.loginIdFindFormFor = loginIdFindFormFor;
        this.loginIdFindFormComponent.showFindForm();
    }

    loginIdFindFormGridClickOK(selectedRows: LoginIdFindFormEvent) {
        if (selectedRows && selectedRows[0] && selectedRows[0].loginId) {
            this.domain.currentSelectedRecord[this.loginIdFindFormFor] = selectedRows[0].loginId;
            this.dataModified();
        }
    }

    validateLoginId(field: any) {
        if (this.domain.currentSelectedRecord[field]) {
            let params = {
                "loginId": this.domain.currentSelectedRecord[field],
            };
            this.angularDataService.validateAssignToData(params, true).subscribe(data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.domain.currentSelectedRecord[field] = lodash.cloneDeep(this.domain.currentSelectedRecordOriginalData[field]);
                }
            });
        }
    }

    openNotificationTemplateFindForm() {
        this.notificationTemplateFindForm.showFindForm();
    }

    notificationTemplateGridClickOK(template) {
        if (template) {
            this.domain.currentSelectedRecord.notifiTempltReassigned = template.description;
            this.dataModified();
        }
    }

    effectivenessChanged() {
        if (this.domain.currentSelectedRecord.effectiveness == 'F' || this.domain.currentSelectedRecord.effectiveness == false) {
            this.domain.currentSelectedRecord.caTypeExt.dfltEffectivenessDays = "";
            this.domain.currentSelectedRecord.caTypeExt.useDateEffectivenessDue = "F";
        }
        this.dataModified();
    }

    changedTypeStyle() {
        this.isTypeStyleStandard = this.domain.currentSelectedRecord.typeStyle == 'S';
        if (this.isTypeStyleStandard) {
            this.domain.currentSelectedRecord.emergencyResponse = "F";
            this.domain.currentSelectedRecord.containment = "F";
            this.domain.currentSelectedRecord.useRiskAssessment = "F";
            this.domain.currentSelectedRecord.effectiveness = "F";
            this.domain.currentSelectedRecord.mustEnterContainmentText = "F";
            this.domain.currentSelectedRecord.mustEnterEffectivenessText = "F";
        } else {
            this.domain.currentSelectedRecord.emergencyResponse = "T";
            this.domain.currentSelectedRecord.containment = "T";
            this.domain.currentSelectedRecord.useRiskAssessment = "F";
            this.domain.currentSelectedRecord.effectiveness = "T";
            this.domain.currentSelectedRecord.mustEnterContainmentText = "F";
            this.domain.currentSelectedRecord.mustEnterEffectivenessText = "F";
        }
        this.dataModified();
    }

    enableTabOption() {
        return this.domain.currentSelectedRecord.typeStyle == 'T' ? true : this.domain.currentSelectedRecord.containment == 'T';
    }

    allowOnlyNumbers(event: KeyboardEvent): boolean {
        const charCode = (event.which) ? event.which : event.keyCode;
        // Allow backspace, delete, tab, escape, enter
        if (charCode === 8 || charCode === 9 || charCode === 27 || charCode === 13 || charCode === 46) {
            return true;
        }
        // Allow Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+X
        if (event.ctrlKey && (charCode === 65 || charCode === 67 || charCode === 86 || charCode === 88)) {
            return true;
        }
        // Allow numbers 0-9
        if (charCode >= 48 && charCode <= 57) {
            return true;
        }
        // Prevent all other characters
        event.preventDefault();
        return false;
    }
}
