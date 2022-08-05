// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import {GtCertificationLetterService} from './gtCertificationLetter.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { TipDownloadFileComponent } from '../../tipBasicComponents/tip-download-file/tip-download-file.component';
import { GetCalRecordRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getCalRecordRequestDTO.model';
import { MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { GtCertificationLetterDTO } from 'src/sm_client/app/common/dataservice/dto/gtCertificationLetterDTO.model';

@Component({
	selector: 'gt-certification-letter',
    templateUrl: './gtCertificationLetter.html'
  })
export class GtCertificationLetter extends BaseComponentController implements OnInit, OnDestroy{
    record: QueryValues;

    @ViewChild(TipDownloadFileComponent) tipDownLoadFileComponent: TipDownloadFileComponent;
	
    constructor(private gtCertificationLetterService: GtCertificationLetterService, dataService: DataService,
        messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("gtCertificationLetter", dataService, uiRouter, null, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        this.activate();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        this.record = {};
        this.record.showImage = false;
    }

    onKeyUp(event) {
        if(event.key == "Enter") {
            this.triggerReport();
        }
    }

    getCalRecord(request) {
        return this.dataService.getCalRecord(request).then(result => result.data);
    }

    triggerReport() {
        let params: GetCalRecordRequestDTO = {
            "gtsn":         this.record.gtsn,
            "businessUnit": this.userData.businessUnit,
        };
        this.gtCertificationLetterService.getCalRecord(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.tipSharedService.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK)
            } else {
                if (data.gtCalRecord && data.gtCalRecord.calComplete && data.gtCalRecord.calComplete === "T") {
                    this.downloadReport();
                } else {
                    let warningMessage = this.vari[0].ENTER_VALID_CLOSED_GTSN;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                }
            }
        });
    }

    downloadReport () {
        this.tipDownLoadFileComponent.downloadFileFromServer({method: "POST", name: 'gt/gtCertificationLetter', fields: this.prepParamsForReport()});
    }

    prepParamsForReport () {
        let params: GtCertificationLetterDTO = {
            "gtsn":         this.record.gtsn,
            "showImage":    this.record.showImage,
            "businessUnit": this.userData.businessUnit,
        };

        return params;
    }
}

interface QueryValues{
    showImage?: boolean;
    gtsn?: number;
}

