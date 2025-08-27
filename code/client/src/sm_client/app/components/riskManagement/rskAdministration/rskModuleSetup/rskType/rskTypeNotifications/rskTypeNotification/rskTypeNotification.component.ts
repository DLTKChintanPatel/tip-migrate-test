'use strict';
import { Component, OnInit, OnDestroy, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NotificationTemplateFindFormComponent, NotificationTemplateFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { RskTypeDomain } from "../../rskType.domain";
import { RskTypeService } from "../../rskType.svc";
import { RskTypeCommonController } from "../../rskTypeCommon.controller";
import { RskTypeNotificationService } from "./rskTypeNotification.svc";

@Component({
    selector: 'rsk-type-notifications-notification',
	templateUrl: './rskTypeNotification.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],    
})
export class RskTypeNotificationComponent extends RskTypeCommonController implements OnInit, OnDestroy {
    notificationTemplateFindForm = new LazyLoadedChildHelper<NotificationTemplateFindFormComponent>();
    @ViewChild(NotificationTemplateFindFormComponent) set notificationTemplateFindFormInit(element: NotificationTemplateFindFormComponent) {
        this.notificationTemplateFindForm.componentSetter(element);
    }

    constructor(public rskTypeNotificationService: RskTypeNotificationService, domain: RskTypeDomain, rskTypeService: RskTypeService, tipSharedService: TipSharedService) {
        super("rskTypeNotification", domain, rskTypeService, tipSharedService);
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
