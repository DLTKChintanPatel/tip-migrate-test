// LINT_TAG C439CCE3E4C9EECAE3E67CE5884708DC499ACB6AAE491C5BEB0C96930986296E
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ChTypeDomain } from '../chType.domain';
import { ChTypeService } from '../chType.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NotificationTemplateFindFormComponent, NotificationTemplateFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { chTypeCommonController } from '../chTypeCommon.controller';
import { ChEscalationService } from './chEscalation.service';

@Component({
    selector: 'ch-escalation',
    templateUrl: './chEscalation.html'
})
export class ChEscalationComponent extends chTypeCommonController implements OnInit, OnDestroy {
    chEscalationService: ChEscalationService;
    chTypeService: ChTypeService;
    domain: ChTypeDomain;
    dataField: string;
    moduleType: string;
    value: any;
    
    notificationTemplateFindFormComponent = new LazyLoadedChildHelper<NotificationTemplateFindFormComponent>();
    
    @ViewChild(NotificationTemplateFindFormComponent) set notificationTemplateFindFormInit(element: NotificationTemplateFindFormComponent) {
        this.notificationTemplateFindFormComponent.componentSetter(element);
    }
    constructor(chEscalationService: ChEscalationService, chTypeDomain: ChTypeDomain, chTypeService: ChTypeService, tipSharedService: TipSharedService) {
        super("chTypeEscalation", chTypeDomain, tipSharedService);
        this.chEscalationService = chEscalationService;
        this.chTypeService = chTypeService;
        this.domain = chTypeDomain;
    }
    ngOnInit(): void {
        super.onInit();
        this.moduleType = 'CH';
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    openNotificationTemplateFindForm(dataField: string): void {
        this.dataField = dataField;
        // openNotificationTemplateFindForm(this, 'CH');
        this.notificationTemplateFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        })
    }

    notificationTemplateGridClickOK(template: NotificationTemplateFindFormEvent): void {
        if (template) {
            this.domain.currentSelectedRecord.chTypeExt[this.dataField] = template.description;
            this.dataModified();
        }
    }
}
