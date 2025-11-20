'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AmTypeService } from './../amType.service';
import { AmTypeDomain } from './../amType.domain';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AmTypeCommonController } from './../amTypeCommon.controller';
import { AmTypeEscalationService } from './amTypeEscalation.service';
import { LazyLoadedChildHelper } from './../../../../sharedTools/LazyLoadedChildHelper';
import { NotificationTemplateFindFormComponent, NotificationTemplateFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.component';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'am-type-escalation',
    templateUrl: './amTypeEscalation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class AmTypeEscalationComponent extends AmTypeCommonController implements OnInit, OnDestroy {
    moduleType: string;
    templateFindFormDataField: string;
    
    notificationTemplateFindForm = new LazyLoadedChildHelper<NotificationTemplateFindFormComponent>();
    @ViewChild(NotificationTemplateFindFormComponent) set notificationTemplateFindFormInit(e: NotificationTemplateFindFormComponent) {
        this.notificationTemplateFindForm.componentSetter(e);
    }

    constructor(public domain: AmTypeDomain, public tipSharedService: TipSharedService, public amTypeService: AmTypeService, public navigationService: NavigationService, public router: Router) {
        super("amTypeEscalation", domain, tipSharedService, amTypeService, navigationService, router);
    }
    
    ngOnInit(): void {
        super.onInit();
        this.moduleType = "AM";
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    openNotificationTemplateFindForm(dataField: string) {
        this.templateFindFormDataField = dataField;
        this.notificationTemplateFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    notificationTemplateGridClickOK(template: NotificationTemplateFindFormEvent) {
        if (template) {
            this.domain.currentSelectedRecord.amTypeExt[this.templateFindFormDataField] = template.description;
            this.dataChanged();
        }
    }
}// Missing CommonModule export
