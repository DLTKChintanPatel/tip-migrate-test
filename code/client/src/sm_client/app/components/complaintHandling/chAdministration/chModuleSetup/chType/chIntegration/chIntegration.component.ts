// LINT_TAG 9D6B0A063EF547AC20EBEDA697034B4D2AF9FDA21DCF83F20D8CBBB5EA78901A
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NcTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncTypeRequestDTO.model';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ChTypeDomain } from '../chType.domain';
import { ChTypeService } from '../chType.service';
import { ChTypeCommonController } from '../chTypeCommon.controller';
import { ChIntegrationService } from './chIntegration.service';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';

@Component({
    selector: 'ch-integration',
    templateUrl: './chIntegration.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ],    
})
export class ChIntegrationComponent extends ChTypeCommonController implements OnInit, OnDestroy {
    messageDialogBoxService: MessageDialogBoxService;
    constructor(public chIntegrationService: ChIntegrationService, public domain: ChTypeDomain, public chTypeService: ChTypeService, public tipSharedService: TipSharedService) {
        super("chIntegration", domain, tipSharedService);
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
    }
    ngOnInit(): void {
        super.onInit();
        this.loadNcTypes();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadNcTypes(): void {
        if (listNullOrEmpty(this.domain.ncTypes)) {
            let params: NcTypeRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "modLinkFrom":  "CH"
            };
            this.chIntegrationService.getNcTypeList(params).subscribe(data=> {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    let dupArr = data.ncTypeList.map(item => item.typeCode);
                    this.domain.ncTypes=["",...dupArr];
                }
            });
        }
    }
}
