'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import {RiLotCertificationLetterService} from './riLotCertificationLetter.service';
import BaseComponentController from '../../../baseComponent.controller';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { ReceiverFindFormComponent, ReceiverFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/receiverFindForm/receiverFindForm.component';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { isNullOrEmpty, isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { RiRecordRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riRecordRequestDTO.model';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';

@Component({
	selector: 'ri-lot-certification-letter',
    templateUrl: './riLotCertificationLetter.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipDownloadFileComponent,
        ReceiverFindFormComponent,
        CapitalizeDirective
    ]})
export class RiLotCertificationLetter extends BaseComponentController implements OnInit, OnDestroy{
    riLotCertificationLetterService: RiLotCertificationLetterService;
    angularDataService: AngularDataService;
    vari: any[];
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    receiverFindFormComponent = new LazyLoadedChildHelper<ReceiverFindFormComponent>();
    lotCertLetterReportParam: RiRecordRequestDTO;
    receiverNumberMRUValues: string[];
    @ViewChild(ReceiverFindFormComponent) set receiverFindFormInit(element: ReceiverFindFormComponent) {
        this.receiverFindFormComponent.componentSetter(element);
    }
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    constructor(riLotCertificationLetterService: RiLotCertificationLetterService, angularDataService: AngularDataService,
        messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("riLotCertificationLetter", angularDataService, navigationService, null, tipSharedService, router);
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.riLotCertificationLetterService = riLotCertificationLetterService;
        this.vari = this.angularDataService.returnLanguage();
        this.navigationService = navigationService;

        this.lotCertLetterReportParam = {};
        this.receiverNumberMRUValues = [];
    }

    ngOnInit(): void {
        super.onInit();
        this.clearFields();
        this.receiverNumberMRUValues = this.angularDataService.getMRUList("receiverNumberMRU");
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    async runReport() {
        let validReceiver = await this.isValidReceiverRecord();
        if (validReceiver) {
            this.getRiLotCertificationLetterReport();
        }
    }

    async isValidReceiverRecord() {
        let isValid = false;
        let warnMessage;
        if (isNullOrEmpty(this.lotCertLetterReportParam.receiverNumber)) {
            warnMessage = this.getVariMessage("RECEIVER_NUMBER_CANNOT_BE_BLANK");
        } else {
            let inspStatus = await this.isInspectionStatusCompleted();
            isValid = inspStatus.isCompleted;
            warnMessage = inspStatus.warnMessage;
        }
        if (!isValid) {
            this.messageDialogBoxService
                .show(warnMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(() => this.setFocus('receiverNum'));
        }
        return isValid;
    }

    async isInspectionStatusCompleted() {
        let isCompleted = false;
        let warnMessage;
        let params :RiRecordRequestDTO = {
            "receiverNumber": this.lotCertLetterReportParam.receiverNumber,
            "businessUnit":   this.userData.businessUnit
        };
        let data = await this.riLotCertificationLetterService.getRiRecord(params).toPromise();
        if (data.message || isNullOrUndefined(data.riRecord)) {
            warnMessage = isNullOrUndefined(data.riRecord) ? this.getVariMessage("RECEIVER_NUMBER_NOT_FOUND") : this.getVariMessage(data.message);
        } else {
            isCompleted = data.riRecord.inspStatus == 'C';
            warnMessage = data.riRecord.inspStatus != 'C' ? this.getVariMessage("RECEIVER_NUMBER_NEEDS_INSPECTION_STATUS_OF_COMPLETED") : null;
        }
        return {
            "isCompleted": isCompleted,
            "warnMessage": warnMessage
        };
    }

    getRiLotCertificationLetterReport() {
        if (this.lotCertLetterReportParam.receiverNumber) {
            this.angularDataService.addMRUEntry('receiverNumberMRU', this.lotCertLetterReportParam.receiverNumber);
        }
        this.tipDownloadFileComponent
        .downloadFileFromServer({method: "PUT", name: 'ri/getRiLotCertificationLetterReport', fields: this.lotCertLetterReportParam});
    }

    clearFields() {
        this.lotCertLetterReportParam = {};
        this.lotCertLetterReportParam.businessUnit = this.userData.businessUnit;
    }

    setFocus(id) {
        setTimeout(()=>{
            $("#" + id).trigger('focus');
        }, 100);
    }

    openReceiverFindForm () {
        this.receiverFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    receiverFindFormGridClickOK ( selectedRow : ReceiverFindFormEvent) {
        this.lotCertLetterReportParam.receiverNumber = selectedRow ? selectedRow[0].receiverNum : "";
    }
}
