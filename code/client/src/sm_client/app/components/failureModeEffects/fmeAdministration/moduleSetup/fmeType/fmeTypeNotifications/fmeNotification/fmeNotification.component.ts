'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { FmeTypeService } from './../../fmeType.service';
import { FmeTypeDomain } from './../../fmeType.domain';
import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { FmeTypeCommonController } from './../../fmeTypeCommon.controller';
import { NotificationTemplateFindFormComponent, NotificationTemplateFindFormEvent } from './../../../../../../common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.component';
import { LazyLoadedChildHelper } from './../../../../../../../sharedTools/LazyLoadedChildHelper';

@Component({
    selector: 'fme-notification',
    templateUrl: './fmeNotification.html',
    standalone: false 
})
export class FmeNotificationComponent extends FmeTypeCommonController implements OnInit, OnDestroy {
    moduleType: string;

    notificationTemplateFindForm = new LazyLoadedChildHelper<NotificationTemplateFindFormComponent>();
    @ViewChild(NotificationTemplateFindFormComponent) set notificationTemplateFindFormInit(element: NotificationTemplateFindFormComponent) {
        this.notificationTemplateFindForm.componentSetter(element);
    }

    constructor(public domain: FmeTypeDomain, public tipSharedService: TipSharedService, public fmeTypeService: FmeTypeService) {
        super("fmeNotification", domain, tipSharedService, fmeTypeService);
    }
    
    ngOnInit(): void {
        super.onInit();
        this.moduleType = "FME";
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    openNotificationTemplateFindForm() {
        this.notificationTemplateFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    notificationTemplateGridClickOK(template: NotificationTemplateFindFormEvent) {
        if (template) {
            this.domain.currentSelectedRecord.notifiTempltReassigned = template.description;
            this.dataModified();
        }
    }
}// Missing CommonModule export
