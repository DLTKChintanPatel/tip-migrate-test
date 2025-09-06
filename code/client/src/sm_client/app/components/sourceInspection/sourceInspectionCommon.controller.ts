import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { Router } from '@angular/router';import BaseComponentController from "../baseComponent.controller";
import { SourceInspectionDomain } from "./sourceInspection.domain";
import { SourceInspectionService } from "./sourceInspection.service";

export class SourceInspectionCommonController extends BaseComponentController {
   
    receiverNum: any;
    inspStatus: any;
    whoResp: any;
    whoModified: any;
    lotQty: any;
    risn: any;
    businessUnit: string;

    constructor(name: string,public sourceInspectionService: SourceInspectionService,public domain: SourceInspectionDomain,
        tipSharedService: TipSharedService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);

    }

    setCanSave(val) {
        this.domain.saveFlag = val;
    }

    setCanCancel(val) {
        this.domain.cancelFlag = val;
    }

    //Set the header information.
    setHeaderInfo(rowData) {
        this.domain.headerData.receiverNum = rowData.receiverNum;
        this.domain.headerData.inspStatus = rowData.inspStatus;
        this.domain.headerData.whoResp = rowData.whoResp;
        this.domain.headerData.whoModified = rowData.whoModified;
        this.domain.headerData.lotQty = rowData.lotQty;
        this.risn = rowData.risn;
        this.businessUnit = rowData.businessUnit;
    }

}