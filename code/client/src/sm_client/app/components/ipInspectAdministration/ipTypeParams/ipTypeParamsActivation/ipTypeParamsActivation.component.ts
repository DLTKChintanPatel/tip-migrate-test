// LINT_TAG DBF2F4A51E624D9658B5DAFFABF59873D22AD8CC30A63CA07463077202634747
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { IpTypeParamsActivationService } from './ipTypeParamsActivation.service';
import { IpTypeParamsService } from '../ipTypeParams.service';
import { IpTypeParamsDomain } from '../ipTypeParams.domain';
import { IpTypeParamsCommonController } from '../ipTypeParamsCommonController';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { BasicDropdownElement } from 'src/sm_client/app/types/tipBasicTypes';
import { frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';

@Component({
	selector: 'ip-type-params-activation',
	templateUrl: './ipTypeParamsActivation.html'
  })
export class IpTypeParamsActivation extends IpTypeParamsCommonController implements OnInit, OnDestroy {
    domain: IpTypeParamsDomain;
    findFormField: string;
    screenIsViewOnly: boolean;
    revisionDate: string;
    messageDialogBoxService: MessageDialogBoxService;
    displayInspMenuItemsArray: BasicDropdownElement[];

    constructor(ipTypeParamsActivationService: IpTypeParamsActivationService, ipTypeParamsDomain: IpTypeParamsDomain, 
        ipTypeParamsService: IpTypeParamsService,  public tipSharedService: TipSharedService) {
        super("ipTypeParamsActivation", ipTypeParamsService, ipTypeParamsDomain, tipSharedService);
        this.domain = ipTypeParamsDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.angularDataService = tipSharedService.angularDataService;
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

    cleanup ( eventType, event ) {
        return this.cleanupHandlerEvent ( eventType, event ) ;
    }
}
