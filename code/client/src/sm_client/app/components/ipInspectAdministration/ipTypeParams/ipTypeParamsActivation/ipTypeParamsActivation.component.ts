'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { IpTypeParamsActivationService } from './ipTypeParamsActivation.service';
import { IpTypeParamsService } from '../ipTypeParams.service';
import { IpTypeParamsDomain } from '../ipTypeParams.domain';
import { IpTypeParamsCommonController } from '../ipTypeParamsCommonController';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { BasicDropdownElement } from 'src/sm_client/app/types/tipBasicTypes';
import { frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { FindFormLoginIdDTO } from 'src/sm_client/app/common/dataservice/dto/findFormLoginIdDTO.model';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'ip-type-params-activation',
	templateUrl: './ipTypeParamsActivation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        LoginIdFindFormComponent
    ],
  })
export class IpTypeParamsActivation extends IpTypeParamsCommonController implements OnInit, OnDestroy {
    domain: IpTypeParamsDomain;
    findFormField: string;
    screenIsViewOnly: boolean;
    revisionDate: string;
    messageDialogBoxService: MessageDialogBoxService;
    displayInspMenuItemsArray: BasicDropdownElement[];

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindInit(element: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(element);
    }

    constructor(ipTypeParamsActivationService: IpTypeParamsActivationService, ipTypeParamsDomain: IpTypeParamsDomain, 
        ipTypeParamsService: IpTypeParamsService,  public tipSharedService: TipSharedService, router: Router) {
        super("ipTypeParamsActivation", ipTypeParamsService, ipTypeParamsDomain, tipSharedService, router);
        this.domain = ipTypeParamsDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.angularDataService = tipSharedService.angularDataService;
    }

    ngOnInit(): void {
        super.onInit();
        this.userData = this.angularDataService.getUser().getUserData();
        this.displayRevisedDate();
        this.displayInspMenuItemsArray = [
            { "id": "N", "name": "None" },
            { "id": "I", "name": "IP History" },
            { "id": "C", "name": "NC History" },
            { "id": "B", "name": "Both" }
        ];
        
        setTimeout(() => {
            document.getElementById("typeCodeFld").focus();
        }, 500);

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.angularDataService.returnLanguage();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED_OR_SAVED_OR_CANCELED", () => {
            this.displayRevisedDate();
        });

        if(!this.domain.selectedListRow.ipTypeExt) {
            this.domain.selectedListRow.ipTypeExt = {};
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    displayRevisedDate() {
        this.revisionDate = this.angularDataService.dateToFrmtDateDetailed(frmtDateToDate(this.domain.selectedListRow?.revisionDate));
    }

    ipTypeChanged() {
        this.domain.allowIpTypeValidation = true;
        this.dataChanged();
    }
    
    openLoginIdFindForm(): void {
        this.loginIdFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }
    
    loginIdFindFormGridClickOK(rows: FindFormLoginIdDTO[]): void {
        this.domain.selectedListRow.typeAdmin = rows[0].loginId;
        this.dataChanged();
    }

    cleanup ( eventType, event ) {
        return this.cleanupHandlerEvent ( eventType, event ) ;
    }
}
