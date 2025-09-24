'use strict';

import { Component, OnInit, OnDestroy, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NotificationTemplateFindFormComponent, NotificationTemplateFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { CmTypeDomain } from "../../cmType.domain";
import { CmTypeService } from "../../cmType.svc";
import { CmTypeCommonController } from "../../cmTypeCommon.controller";
import { CmTypeNotificationService } from "./cmTypeNotification.svc";
import { TipTrueFalseValueDirective } from "src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive";

@Component({
    selector: 'cm-type-notifications-notification',
	templateUrl: './cmTypeNotification.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        NotificationTemplateFindFormComponent,
        TipTrueFalseValueDirective
    ],    
})
export class CmTypeNotificationComponent extends CmTypeCommonController implements OnInit, OnDestroy {
    notificationTemplateFindForm = new LazyLoadedChildHelper<NotificationTemplateFindFormComponent>();
    @ViewChild(NotificationTemplateFindFormComponent) set notificationTemplateFindFormInit(element: NotificationTemplateFindFormComponent) {
        this.notificationTemplateFindForm.componentSetter(element);
    }

    constructor(public cmTypeNotificationService: CmTypeNotificationService, cmTypeDomain: CmTypeDomain, cmTypeService: CmTypeService, tipSharedService: TipSharedService, router: Router) {
        super("cmTypeNotification", cmTypeDomain, cmTypeService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    openNotificationTemplateFindForm(): void {
        this.notificationTemplateFindForm.loadComponent().then(element => {
            element.showFindForm(false);
        });
    }

    notificationTemplateGridClickOK(template: NotificationTemplateFindFormEvent): void {
        if (template) {
            this.domain.currentSelectedRecord.notifiTempltReassigned = template.description;
            this.dataModified();
        }
    }
}// Missing CommonModule export
