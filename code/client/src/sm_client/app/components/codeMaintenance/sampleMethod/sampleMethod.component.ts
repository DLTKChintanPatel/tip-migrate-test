// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import {SampleMethodService} from './sampleMethod.service';
import {SampleMethodDomain} from './sampleMethod.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { SampleMethodUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sampleMethodUpdateRequestDTO.model';

@Component({
	selector: 'sample-method',
    templateUrl: './sampleMethod.html'
  })
export class SampleMethod extends BaseComponentController implements OnInit, OnDestroy{
    sampleMethodService: SampleMethodService;
    dataService: DataService;
    vari: any[];
    domain: SampleMethodDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(sampleMethodService: SampleMethodService, dataService: DataService,
        sampleMethodDomain: SampleMethodDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("sampleMethod", dataService, uiRouter, sampleMethodDomain, tipSharedService);

        this.domain = sampleMethodDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.sampleMethodService = sampleMethodService;
        this.vari = this.dataService.returnLanguage();
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }


    deleteSelectedRecord() {
        if (this.domain.currentSelectedRecord.tipDefault == 'T') {
            this.warningMessage = this.getVariMessage('CANNOT_DELETE_A_TIP_DEFAULT_SAMPLE_METHOD');
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            return;
        }
        let params : SampleMethodUpdateRequestDTO = {
            "sampleMethod": {
                ...this.domain.currentSelectedRecord,
                "samplForRiTrace": this.domain.currentSelectedRecord.samplForRiTrace ? 'T' : 'F',
                "samplForIpTrace": this.domain.currentSelectedRecord.samplForIpTrace ? 'T' : 'F',
            },
            "isNew":        false,
            "isDeleting":   true,
            "businessUnit": this.userData.businessUnit
        };

        this.sampleMethodService.saveOrUpdateSampleMethod(params).subscribe(data => {
            if (data.message) {
                let message = data.message;
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.headerButtonRowComponent.removeFromGrid();
            }
        });
    }        
}
