// LINT_TAG C439CCE3E4C9EECAE3E67CE5884708DC499ACB6AAE491C5BEB0C96930986296E
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChTypeDomain } from '../chType.domain';
import { ChTypeService } from '../chType.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NotificationTemplateFindFormComponent, NotificationTemplateFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { ChTypeCommonController } from '../chTypeCommon.controller';
import { ChEscalationService } from './chEscalation.service';
import * as lodash from 'lodash';

@Component({
    selector: 'ch-escalation',
    templateUrl: './chEscalation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        NotificationTemplateFindFormComponent
    ],    
})
export class ChEscalationComponent extends ChTypeCommonController implements OnInit, OnDestroy {
    dataField: string;
    moduleType: string;

    notificationTemplateFindFormComponent = new LazyLoadedChildHelper<NotificationTemplateFindFormComponent>();
    
    @ViewChild(NotificationTemplateFindFormComponent) set notificationTemplateFindFormInit(element: NotificationTemplateFindFormComponent) {
        this.notificationTemplateFindFormComponent.componentSetter(element);
    }
    constructor(public chEscalationService: ChEscalationService, public domain: ChTypeDomain, public chTypeService: ChTypeService, public tipSharedService: TipSharedService) {
        super("chTypeEscalation", domain, tipSharedService);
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
        this.notificationTemplateFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        })
    }

    notificationTemplateGridClickOK(template: NotificationTemplateFindFormEvent): void {
        if (!lodash.isEmpty(template)) {
            this.domain.currentSelectedRecord.chTypeExt[this.dataField] = template.description;
            this.dataModified();
        }
    }
}
