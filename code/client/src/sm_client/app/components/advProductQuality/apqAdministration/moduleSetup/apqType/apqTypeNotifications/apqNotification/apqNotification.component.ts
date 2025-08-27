// LINT_TAG 5D5E412862A52610F49EDA493DFDD0F440E70620E6E50C07FABC2947C2D386E7
'use strict';

import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../../../services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ApqNotificationService } from './apqNotification.service';
import { ApqTypeService } from '../../apqType.service';
import { ApqTypeDomain } from '../../apqType.domain';
import ApqTypeCommonController from '../../apqTypeCommonController';
import { NotificationTemplateFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.component';

@Component({
	selector: 'apq-notification',
	templateUrl: './apqNotification.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        NotificationTemplateFindFormComponent
    ]    
  })
export class ApqNotification extends ApqTypeCommonController implements OnInit, OnDestroy {
    apqNotificationService: ApqNotificationService;
    apqTypeService: ApqTypeService;
    domain: ApqTypeDomain;
    moduleType: string;
    @ViewChild(NotificationTemplateFindFormComponent) notificationTemplateFindForm: NotificationTemplateFindFormComponent;

    constructor(apqNotificationService: ApqNotificationService, 
        apqTypeDomain: ApqTypeDomain, apqTypeService: ApqTypeService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("apqNotification", apqTypeService, apqTypeDomain, navigationService, tipSharedService);
        this.apqNotificationService = apqNotificationService;
        this.domain = apqTypeDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.moduleType = 'APQ';
    }

    ngOnDestroy(): void {
        super.onDestroy();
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
}
