'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AmTypeService } from './../amType.service';
import { AmTypeDomain } from './../amType.domain';
import { AmTypeCommonController } from './../amTypeCommon.controller';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NotificationTemplateFindFormComponent, NotificationTemplateFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.component';
import { LazyLoadedChildHelper } from './../../../../sharedTools/LazyLoadedChildHelper';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { FindFormLoginIdDTO } from 'src/sm_client/app/common/dataservice/dto/findFormLoginIdDTO.model';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'am-type-activation',
    templateUrl: './amTypeActivation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class AmTypeActivationComponent extends AmTypeCommonController implements OnInit, OnDestroy {
    frequencyTypeList: string[];
    templateFindFormDataField: string;
    moduleType: string;

    notificationTemplateFindForm = new LazyLoadedChildHelper<NotificationTemplateFindFormComponent>();
    @ViewChild(NotificationTemplateFindFormComponent) set notificationTemplateFindFormInit(element: NotificationTemplateFindFormComponent) {
        this.notificationTemplateFindForm.componentSetter(element);
    }

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindInit(element: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(element);
    }

    constructor(public domain: AmTypeDomain, public tipSharedService: TipSharedService, public amTypeService: AmTypeService, public navigationService: NavigationService, public router: Router) {
        super("amTypeActivation", domain, tipSharedService, amTypeService, navigationService, router);
    }
    
    ngOnInit(): void {
        super.onInit();
        this.moduleType = "AM";
        this.frequencyTypeList = [ 'D', 'W', 'M', 'Y' ];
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

    openLoginIdFindForm(): void {
        this.loginIdFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }
    
    loginIdFindFormGridClickOK(rows: FindFormLoginIdDTO[]): void {
        this.domain.currentSelectedRecord.typeAdmin = rows[0].loginId;
        this.dataChanged();
    }
}// Missing CommonModule export
