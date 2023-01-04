import { UIRouter } from "@uirouter/angular";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import { ChRecordGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/chRecordGetRequestDTO.model";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import BaseComponentController from "../../../baseComponent.controller";
import { ChReportsDomain } from "./chReports.domain";
import { ChReportsService } from "./chReports.service";

export class ChReportsCommonController extends BaseComponentController {

    domain: ChReportsDomain;
    chReportsService: ChReportsService;

    constructor(name: string, dataService: DataService, chReportsService: ChReportsService, uiRouter: UIRouter, chReportsDomain: ChReportsDomain, tipSharedService: TipSharedService) {
        super(name, dataService, uiRouter, chReportsDomain, tipSharedService);  
        
        this.chReportsService = chReportsService;
        this.domain = chReportsDomain;
     }

    validateChNumber() {
            let params : ChRecordGetRequestDTO = {
                "chnumber": this.domain.chNumber,
                "businessUnit": this.userData.businessUnit
            };
            
            return firstValueFrom(this.chReportsService.checkChIdentification(params)).then( data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                } else {
                    if (!data.success) {
                        let message = this.vari[0].CH_NUMBER_NOT_VALID;
                        message = message.replace("%1%", this.domain.chNumber);
                        this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        this.domain.chNumber = "";
                        return false;
                    } else {
                        return true;
                    }
                }
            });
    }

    getMRUList(params: string) {
        return this.chReportsService.getMRUList(params);
    }

    addMRUEntry(params: string, value: string) {
        return this.chReportsService.addMRUEntry(params,value)
    }


}