import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { ChRecordGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/chRecordGetRequestDTO.model";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import BaseComponentController from "../../../baseComponent.controller";
import { ChReportsDomain } from "./chReports.domain";
import { ChReportsService } from "./chReports.service";

export class ChReportsCommonController extends BaseComponentController {

    domain: ChReportsDomain;
    chReportsService: ChReportsService;

    constructor(name: string, angularDataService: AngularDataService, chReportsService: ChReportsService, navigationService: NavigationService, chReportsDomain: ChReportsDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, chReportsDomain, tipSharedService, router);  
        
        this.chReportsService = chReportsService;
        this.domain = chReportsDomain;
     }

    validateChNumber() {
        if (this.domain.chNumber) {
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
        } else {
            return Promise.resolve(true);
        }
    }

    getMRUList(params: string) {
        return this.chReportsService.getMRUList(params);
    }

    addMRUEntry(params: string, value: string) {
        return this.chReportsService.addMRUEntry(params,value)
    }

}