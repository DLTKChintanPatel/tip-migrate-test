// LINT_TAG 5D5E412862A52610F49EDA493DFDD0F440E70620E6E50C07FABC2947C2D386E7
'use strict';

import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../../../services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NotificationTemplateFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.component';
import { CaTypeDomain } from '../../caType.domain';
import { CaTypeService } from '../../caType.service';
import CaTypeCommonController from '../../caTypeCommonController';
import { CaEscalationService } from './escalation.service';
import { convertToNonnegativeInteger } from 'src/sm_client/app/utils/numberUtils';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'escalation',
	templateUrl: './escalation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        NotificationTemplateFindFormComponent,
        TipAttributeDirectivesModule
    ],    
  })
export class CaEscalation extends CaTypeCommonController implements OnInit, OnDestroy {
    caEscalationService: CaEscalationService;
    caTypeService: CaTypeService;
    domain: CaTypeDomain;
    moduleType: string;
    @ViewChild(NotificationTemplateFindFormComponent) notificationTemplateFindForm: NotificationTemplateFindFormComponent;
    templateFindFormDataField: string;

    constructor(caEscalationService: CaEscalationService, 
        caTypeDomain: CaTypeDomain, caTypeService: CaTypeService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("caEscalation", caTypeService, caTypeDomain, navigationService, tipSharedService);
        this.caEscalationService = caEscalationService;
        this.domain = caTypeDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.moduleType = 'CA';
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
            this.domain.currentSelectedRecord.caTypeExt[this.templateFindFormDataField] = template.description;
            this.dataModified();
        }
    }

    convertToNonnegativeInteger(object: any, fieldName: string) {
        object[fieldName] = convertToNonnegativeInteger(object[fieldName]);
    }
}
