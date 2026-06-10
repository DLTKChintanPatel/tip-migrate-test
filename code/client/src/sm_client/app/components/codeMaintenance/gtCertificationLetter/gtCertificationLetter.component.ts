'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {GtCertificationLetterService} from './gtCertificationLetter.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { GetCalRecordRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getCalRecordRequestDTO.model';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GtCertificationLetterDTO } from 'src/sm_client/app/common/dataservice/dto/gtCertificationLetterDTO.model';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'gt-certification-letter',
    templateUrl: './gtCertificationLetter.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipDownloadFileComponent,
        TipAttributeDirectivesModule
    ],  })
export class GtCertificationLetter extends BaseComponentController implements OnInit, OnDestroy{
    record: QueryValues;

    @ViewChild(TipDownloadFileComponent) tipDownLoadFileComponent: TipDownloadFileComponent;
    reportType: ReportType = {};
	
    constructor(private gtCertificationLetterService: GtCertificationLetterService, angularDataService: AngularDataService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("gtCertificationLetter", angularDataService, navigationService, null, tipSharedService, router);
        this.record = {};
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
        this.reportType = { 'value': 'PDF', 'text': '{{vm.vari[0].PDF_FILE}}' };
    }

    onKeyUp(event) {
        if(event.key == "Enter") {
            this.triggerReport();
        }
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
                    showModal('#downloadCommentsModel');
                } else {
                    let warningMessage = this.vari[0].ENTER_VALID_CLOSED_GTSN;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                }
            }
        });
    }

    downloadReport () {
        hideModal('#downloadCommentsModel');
        this.tipDownLoadFileComponent.downloadFileFromServer({method: "POST", name: 'gt/gtCertificationLetter', fields: this.prepParamsForReport()});
    }

    prepParamsForReport() {
        let params: GtCertificationLetterDTO = {
            "gtsn": this.record.gtsn,
            "showImage": this.record.showImage,
            "businessUnit": this.userData.businessUnit,
            "isReportTypePDF": this.reportType.value == "EXCEL" ? false : true
        };

        return params;
    }

    getDownloadOptions() {
        var options = [
            { 'value': 'PDF', 'text': this.vari[0].PDF_FILE },
            { 'value': 'EXCEL', 'text': this.vari[0].EXCEL_FILE }
        ];
        return options;
    }

    trackTabBy(obj: any) {
		return obj.value;
	}
}

interface QueryValues{
    showImage?: boolean;
    gtsn?: number;
}

export type ReportType = {
    value?: string,
    text?: string
}

