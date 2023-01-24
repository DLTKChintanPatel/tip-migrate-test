// LINT_TAG 6199E95BA05F83CC1E867D0A75EE71347C09267A8504197F9BB97AAAF5EF96EC
'use strict';
import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CmTypeDomain } from '../../cmType.domain';
import { CmTypeService } from '../../cmType.svc';
import { CmTypeCommonController } from '../../cmTypeCommon.controller';
import { CmTypeEscalationService } from './cmTypeEscalation.svc';
import { NotificationTemplateFindFormComponent, NotificationTemplateFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';

@Component({
    selector: 'cm-type-notifications-escalation',
	templateUrl: './cmTypeEscalation.html'
})
export class CmTypeEscalationComponent extends CmTypeCommonController implements OnInit, OnDestroy {
    cmTypeEscalationService: CmTypeEscalationService;
    templateFindFormDataField: string;
    notificationTemplateFindForm = new LazyLoadedChildHelper<NotificationTemplateFindFormComponent>();
    @ViewChild(NotificationTemplateFindFormComponent) set notificationTemplateFindFormInit(element: NotificationTemplateFindFormComponent) {
        this.notificationTemplateFindForm.componentSetter(element);
    }

    constructor(cmTypeEscalationService: CmTypeEscalationService, cmTypeDomain: CmTypeDomain, cmTypeService: CmTypeService, tipSharedService: TipSharedService) {
        super("cmTypeEscalation", cmTypeDomain, cmTypeService, tipSharedService);
        this.cmTypeEscalationService = cmTypeEscalationService;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    openNotificationTemplateFindForm(dataField: string) {
        this.templateFindFormDataField = dataField;
        this.notificationTemplateFindForm.loadComponent().then(element => {
            element.showFindForm(false);
        });
    }

    notificationTemplateGridClickOK(template: NotificationTemplateFindFormEvent) {
        if (template) {
            this.domain.currentSelectedRecord[this.templateFindFormDataField] = template.description;
            this.dataModified();
        }
    }
}