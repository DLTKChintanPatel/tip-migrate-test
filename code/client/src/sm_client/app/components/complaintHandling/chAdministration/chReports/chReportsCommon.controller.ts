import { UIRouter } from "@uirouter/angular";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../../baseComponent.controller";
import { ChReportsDomain } from "./chReports.domain";

export class ChReportsCommonController extends BaseComponentController {

    constructor(name: string, dataService: DataService, uiRouter: UIRouter, chReportsDomain: ChReportsDomain, tipSharedService: TipSharedService) {
        super(name, dataService, uiRouter, chReportsDomain, tipSharedService);

    }

    getDownloadOptions() {
        let options = [
            { 'value': 'PDF', 'text': this.vari[0].PDF_FILE },
            { 'value': 'EXCEL', 'text': this.vari[0].EXCEL_FILE }
        ];
        return options;
    }

    downloadReport() {

    }

    
}