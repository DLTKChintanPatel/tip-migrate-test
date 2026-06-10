'use strict';

import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../../../services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ApqEscalationService } from './apqEscalation.service';
import { ApqTypeService } from '../../apqType.service';
import { ApqTypeDomain } from '../../apqType.domain';
import  ApqTypeCommonController from '../../apqTypeCommonController';
import { NotificationTemplateFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.component';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';

@Component({
	selector: 'apq-escalation',
	templateUrl: './apqEscalation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        NotificationTemplateFindFormComponent,
        TipTrueFalseValueDirective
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
        apqTypeDomain: ApqTypeDomain, apqTypeService: ApqTypeService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("apqEscalation", apqTypeService, apqTypeDomain, navigationService, tipSharedService, router);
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
