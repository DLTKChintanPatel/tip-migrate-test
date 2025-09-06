import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ChReportsDomain } from "../chReports.domain";
import { ChLetterService } from "./chLetter.service";
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { ChReportsCommonController } from "../chReportsCommon.controller";
import { TipDownloadFileComponent } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { ChStandardLetter } from "src/sm_client/app/common/dataservice/domain/chStandardLetter.model";
import { ChReportsService } from "../chReports.service";
import { ChLetterReportRequestDTO } from "src/sm_client/app/common/dataservice/dto/chLetterReportRequestDTO.model";
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';

@Component({
	selector: 'ch-letter',
	templateUrl: './chLetter.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDownloadFileComponent,
        FormsModule
    ],    
})
export class ChLetter extends ChReportsCommonController implements OnInit, OnDestroy {

    chNumberMRUValues: string[];
    chLetterService: ChLetterService;
    letterTypes: ChStandardLetter[];
    requestedBy: string;
    letterType: ChStandardLetter;
    includeGraphic: boolean;
    showName: boolean;
    showChNumberRed: boolean;
    showChNumberRead: boolean;
    domain: ChReportsDomain;
    loginIdFindFormComponent: LoginIdFindFormComponent;
    findFormLoaded: {
        loginId: boolean,
    } = { loginId: false}

    @ViewChild(TipDownloadFileComponent) downloadFile: TipDownloadFileComponent;

    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        if(element && this.findFormLoaded.loginId) {
            this.loginIdFindFormComponent = element;
            this.findLogin();
        }
    }

    constructor(chLetterService: ChLetterService, angularDataService: AngularDataService, navigationService: NavigationService, chReportsDomain: ChReportsDomain, chReportsService: ChReportsService, tipSharedService: TipSharedService, router: Router) {
        super('chLetter', angularDataService, chReportsService, navigationService, chReportsDomain, tipSharedService, router);

        this.chLetterService = chLetterService;
        this.domain = chReportsDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.activate();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        this.chNumberMRUValues = this.getMRUList('chNumberMRU');

        let params : BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit,
        };
    
        this.chLetterService.getChLetterTypeList(params).subscribe( data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.chLetterTypeList && data.chLetterTypeList.length > 0) {
                    this.letterTypes = data.chLetterTypeList;
                } else {
                    this.letterTypes = [];
                }
            }
            this.setupReport();
        });
    }

    clickShowName() {
        if (this.showName) {
            this.requestedBy = this.userData.loginId;
        } else {
            this.requestedBy = "";
        }
    }

    setupReport() {
        this.letterType = this.letterTypes ? this.letterTypes[0] : null;
        this.domain.chNumber = null;
        this.includeGraphic = true;
        this.showName = false;
        this.showChNumberRed = false;
        this.requestedBy = "";
    }

    triggerReport() {
        let res = this.validate();
        if (res.success) {
            this.validateChNumber()
                .then(pass => {
                    if (pass) {
                        this.showChNumberRead = false;
                        this.updateMRUs();
                        this.doReportDownload();
                    }
                });
        } else {
            let warningMessage = res.messages.join("\n");
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    validate() {
        let result = {
            success: true,
            messages: []
        }
        if (!this.domain.chNumber) {
            result.success = false;
            this.showChNumberRed = true;
            let warn = this.vari[0].CH_NUMBER_NOT_VALID;
            warn = warn.replace("%1%", this.domain.chNumber);
            result.messages.push(warn);
        }
        if (this.showName && !this.requestedBy) {
            result.success = false;
            let warn = this.vari[0].VARIABLE_IS_NOT_VALID;
            let rep = this.vari[0].REQUESTED_BY_NAME;
            warn = warn.replace("%1%", rep);
            result.messages.push(warn);
        }
        return result;
    }

    doReportDownload() {
        let params : ChLetterReportRequestDTO = {
            "chnumber": this.domain.chNumber,
            "businessUnit": this.userData.businessUnit,
            "letterType": this.letterType.chLetterType,
            "letterBusinessUnit": this.letterType.businessUnit,
            "includeGraphic": this.includeGraphic,
             "requestedBy": this.requestedBy,
             "showName": this.showName

        };

        this.downloadFile.downloadFileFromServer({name:"ch/getLetterReport", method: "PUT", fields: params });
    }

    updateMRUs () {
        if (this.domain.chNumber) {
            this.addMRUEntry('chNumberMRU', this.domain.chNumber);
        }
    }

    findLogin() {
        if(this.findFormLoaded.loginId) {
            this.loginIdFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.loginId = true;
        }
    }

    loginIdFindFormGridClickOK(rows: LoginIdFindFormEvent) {
            this.requestedBy = rows[0].loginId;
    }
}
