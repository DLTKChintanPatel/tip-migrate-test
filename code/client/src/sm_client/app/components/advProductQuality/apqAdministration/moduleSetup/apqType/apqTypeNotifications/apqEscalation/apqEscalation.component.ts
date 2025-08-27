// LINT_TAG 6199E95BA05F83CC1E867D0A75EE71347C09267A8504197F9BB97AAAF5EF96EC
'use strict';

import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../../../services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ApqEscalationService } from './apqEscalation.service';
import { ApqTypeService } from '../../apqType.service';
import { ApqTypeDomain } from '../../apqType.domain';
import  ApqTypeCommonController from '../../apqTypeCommonController';
import { NotificationTemplateFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.component';

@Component({
	selector: 'apq-escalation',
	templateUrl: './apqEscalation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipNotificationTemplateFindFormComponent
    ]    
  })
export class ApqEscalation extends ApqTypeCommonController implements OnInit, OnDestroy {
    apqEscalationService: ApqEscalationService;
    apqTypeService: ApqTypeService;
    domain: ApqTypeDomain;
    moduleType: string;
    templateFindFormDataField: string;
    @ViewChild(NotificationTemplateFindFormComponent) notificationTemplateFindForm: NotificationTemplateFindFormComponent;

    constructor(apqEscalationService: ApqEscalationService, 
        apqTypeDomain: ApqTypeDomain, apqTypeService: ApqTypeService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("apqEscalation", apqTypeService, apqTypeDomain, navigationService, tipSharedService);
        this.apqEscalationService = apqEscalationService;
        this.domain = apqTypeDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.moduleType = 'APQ';
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    openNotificationTemplateFindForm(dataField) {
        this.templateFindFormDataField = dataField;
        this.notificationTemplateFindForm.showFindForm();
    }

    notificationTemplateGridClickOK(template) {
        if (template) {
            this.domain.currentSelectedRecord[this.templateFindFormDataField] = template.description;
            this.dataModified();
        }
    }
}// Missing CommonModule export
