// LINT_TAG 9D6B0A063EF547AC20EBEDA697034B4D2AF9FDA21DCF83F20D8CBBB5EA78901A
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import $log from 'hlog';
import { NcTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncTypeRequestDTO.model';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ChTypeDomain } from '../chType.domain';
import { ChTypeService } from '../chType.service';
import { chTypeCommonController } from '../chTypeCommon.controller';
import { ChIntegrationService } from './chIntegration.service';

@Component({
    selector: 'ch-integration',
    templateUrl: './chIntegration.html'
})
export class ChIntegrationComponent extends chTypeCommonController implements OnInit, OnDestroy {
    chIntegrationService: ChIntegrationService;
    chTypeService: ChTypeService;
    chTypeDomain: ChTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    constructor(chIntegrationService: ChIntegrationService, chTypeDomain: ChTypeDomain, chTypeService: ChTypeService, tipSharedService: TipSharedService) {
        super("chIntegration", chTypeDomain, tipSharedService);
        this.chIntegrationService = chIntegrationService;
        this.chTypeService = chTypeService;
        this.chTypeDomain = chTypeDomain;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
    }
    ngOnInit(): void {
        super.onInit();
        this.loadNcTypes();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadNcTypes() {
        if (!this.domain.ncTypes) {
            let params: NcTypeRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "modLinkFrom":  "CH"
            };
            this.chIntegrationService.getNcTypeList(params).subscribe(data=> {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.ncTypes = data.ncTypeList.map(item => item.typeCode);
                }
            });
        }
    }
}
