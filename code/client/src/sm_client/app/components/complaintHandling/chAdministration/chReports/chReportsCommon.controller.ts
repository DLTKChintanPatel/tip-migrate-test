import { UIRouter } from "@uirouter/angular";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import { ChRecordGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/chRecordGetRequestDTO.model";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import BaseComponentController from "../../../baseComponent.controller";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import { ChLetterService } from "./chLetter/chLetter.service";
import { ChListingService } from "./chListing/chListing.service";
import { ChReportsDomain } from "./chReports.domain";
import { ChReportsService } from "./chReports.service";


type svcType = ChReportsService | ChLetterService | ChListingService;

export class ChReportsCommonController extends BaseComponentController {

    messageDialogBoxService: MessageDialogBoxService;
    domain: ChReportsDomain;
    chReportsService: svcType;

    constructor(name: string, dataService: DataService, chReportsService: svcType, uiRouter: UIRouter, chReportsDomain: ChReportsDomain, messageDialogBoxService: MessageDialogBoxService, tipSharedService: TipSharedService) {
        super(name, dataService, uiRouter, chReportsDomain, tipSharedService);

        this.messageDialogBoxService = messageDialogBoxService;
        this.domain = chReportsDomain;
        this.chReportsService = chReportsService;
    }

    getDownloadOptions() {
        let options = [
            { 'value': 'PDF', 'text': this.vari[0].PDF_FILE },
            { 'value': 'EXCEL', 'text': this.vari[0].EXCEL_FILE }
        ];
        return options;
    }

    validateChNumber() {
        
            let params : ChRecordGetRequestDTO = {
                "chnumber": this.domain.chNumber,
                "businessUnit": this.userData.businessUnit
            };
            
            return firstValueFrom(this.chReportsService.checkChIdentification(params)).then( data => {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                } else {
                    if (!data.success) {
                        let message = this.vari[0].CH_NUMBER_NOT_VALID;
                        message = message.replace("%1%", this.domain.chNumber);
                        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        this.domain.chNumber = "";
                        return false;
                    } else {
                        return true;
                    }
                }
            });
    }

    downloadReport() {

    }

    
}