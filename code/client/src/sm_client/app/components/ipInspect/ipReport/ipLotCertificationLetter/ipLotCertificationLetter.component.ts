// LINT_TAG 287FFC83B7D337C0718534905971D0961A21D0A9A5A4CFE57AA282CAD9E03BEA
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as lodash from 'lodash';
import BaseComponentController from '../../../baseComponent.controller';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { IpLotCertificationLetterService } from './ipLotCertificationLetter.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { IpRecordRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipRecordRequestDTO.model';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';

@Component({
    selector: 'ip-lot-certification-letter',
    templateUrl: './ipLotCertificationLetter.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipDownloadFileComponent
    ],})

export class IpLotCertificationLetter extends BaseComponentController implements OnInit, OnDestroy {
    ipLotCertificationLetterService: IpLotCertificationLetterService;
    messageDialogBoxService: MessageDialogBoxService;
    sequenceNumber: number;

    @ViewChild(TipDownloadFileComponent) tipDownloadReportComponent: TipDownloadFileComponent;

    constructor(ipLotCertificationLetterService: IpLotCertificationLetterService, angularDataService: AngularDataService, 
        messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("iplotcertificationletter", angularDataService, navigationService, null, tipSharedService);
          
        this.angularDataService = angularDataService;
        this.ipLotCertificationLetterService = ipLotCertificationLetterService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
        let self = this;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    runReport() {
        if (isNullOrEmpty(this.sequenceNumber)) {
            this.showWarningAndFosucToSequenceNumberField("SEQUENCE_NUMBER_CANNOT_BE_BLANK");
            return;
        }
        let params: IpRecordRequestDTO = {
            "sequenceNumber": this.sequenceNumber,
            "businessUnit":   this.userData.businessUnit
        };
        this.ipLotCertificationLetterService.getIpRecord(params).subscribe(data => {
            if (!data || (data && !data.ipRecord)) {
                this.showWarningAndFosucToSequenceNumberField("SEQUENCE_NUMBER_NOT_FOUND");
            } else if (data.ipRecord && data.ipRecord.inspStatus != "C") {
                this.showWarningAndFosucToSequenceNumberField("SEQUENCE_NUMBER_NEEDS_INSPECTION_STATUS_OF_COMPLETED");
            } else {
                this.downloadReport();
            }
        });
    }

    showWarningAndFosucToSequenceNumberField(warningMessage) {
        warningMessage = this.getVariMessage(warningMessage);
        this.messageDialogBoxService
            .show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
            .then(() => $("#sequenceNum").trigger("focus"));
    }

    downloadReport() {
        let params = {
            "sequenceNumber": this.sequenceNumber,
            "businessUnit":   this.userData.businessUnit
        };
        this.tipDownloadReportComponent.downloadFileFromServer( 
            {
              method: "PUT", 
              name: 'ip/getIpLotCertificationLetterReport', 
              fields: params
            });
    }
}// Missing CommonModule export
