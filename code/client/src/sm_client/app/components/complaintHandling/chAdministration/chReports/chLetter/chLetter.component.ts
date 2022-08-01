import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ChReportsDomain } from "../chReports.domain";
import { ChLetterService } from "./chLetter.service";
import $log from 'hlog';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { ChReportsCommonController } from "../chReportsCommon.controller";
import { TipDownloadFileComponent } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component";


@Component({
	selector: 'ch-letter',
	templateUrl: './chLetter.html'
})
export class ChLetter extends ChReportsCommonController implements OnInit, OnDestroy {

    chNumberMRUValues: string[];
    chLetterService: ChLetterService;
    letterTypes: any[];
    requestedBy: string;
    chLetterType: any;
    letterType: any;
    chNumber: string;
    includeGraphic: boolean;
    showName: boolean;
    showChNumberRed: boolean;
    showChNumberRead: boolean;
    messageDialogBoxService: MessageDialogBoxService;

    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;
    @ViewChild(TipDownloadFileComponent) downloadFile: TipDownloadFileComponent;

    constructor(chLetterService: ChLetterService, dataService: DataService, uiRouter: UIRouter, chReportsDomain: ChReportsDomain, messageDialogBoxService: MessageDialogBoxService, tipSharedService: TipSharedService) {
        super('chLetter', dataService, uiRouter, chReportsDomain, tipSharedService);

        chLetterService = chLetterService;
    }

    ngOnInit(): void {
        super.onInit();
        this.activate();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }


    activate() {
        this.chNumberMRUValues = this.dataService.getMRUList('chNumberMRU');

        let params = {
            "businessUnit": this.userData.businessUnit,
        };
    
        this.chLetterService.getChLetterTypeList(params).subscribe( data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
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
        this.chLetterType = null;
        this.letterType = this.letterTypes ? this.letterTypes[0] : null;
        this.chNumber = null;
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
                        this.updateMRUs();
                        this.doReportDownload();
                    }
                });
        } else {
            let warningMessage = res.messages.join("\n");
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    validate() {
        let result: res = {};
        result.success = true;
        result.messages = [];
        if (!this.chNumber) {
            result.success = false;
            this.showChNumberRed = true;
            let warn = this.vari[0].CH_NUMBER_NOT_VALID;
            warn = warn.replace("%1%", this.chNumber);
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

    validateChNumber() {
        let params = {
            "chnumber": this.chNumber,
            "businessUnit": this.userData.businessUnit
        };
     
        return new Promise<boolean>((resolve) => {
            this.chLetterService.checkChIdentification(params).subscribe( data => {
                $log.info("validateChNumber data: ", data);
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    resolve(false);
                } else {
                    if (!data.success) {
                        this.showChNumberRed = true;
                        let warn = this.vari[0].CH_NUMBER_NOT_VALID;
                        warn = warn.replace("%1%", this.chNumber);
                        this.messageDialogBoxService.show(warn, this.enums.MESSAGE_DIALOG_BOX.OK);
                        this.chNumber = null;
                        resolve(false);
                    } else {
                        this.showChNumberRead = false;
                        resolve(true);
                    }
                }
            });
        })
    }

    doReportDownload() {
        let params = {
            "chnumber": this.chNumber,
            "businessUnit": this.userData.businessUnit,
            "letterType": this.letterType.chLetterType,
            "letterBusinessUnit": this.letterType.businessUnit,
            "includeGraphic": this.includeGraphic,
             "requestedBy": this.requestedBy,
             "showName": this.showName

        };

        let downloadParams : DownloadAttachmentHttpParams = {
            "name": "ch/getLetterReport",
            "method": "PUT",
            "fields": params
        }
        this.downloadFile.downloadFileFromServer(downloadParams);
    }

    updateMRUs () {
        if (this.chNumber) {
            this.dataService.addMRUEntry('chNumberMRU', this.chNumber);
        }
    }

    findLogin() {
        // openLoginIdFindForm(this, false, null);
        this.loginIdFindFormComponent.showFindForm();
    }

    loginIdFindFormGridClickOK(rows: LoginIdFindFormEvent) {
        if (rows && rows.length) {
            this.requestedBy = rows[0].loginId;
        }
    }
}

interface res {
    success?: boolean;
    messages?: string[];
}

type SUPPORTED_METHOD = "POST" | "PUT";

type DownloadAttachmentHttpParams = {
    name: string,
    method: SUPPORTED_METHOD,
    fields: any
  }
  