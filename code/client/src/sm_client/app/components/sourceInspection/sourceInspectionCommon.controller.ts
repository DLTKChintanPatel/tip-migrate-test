import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import BaseComponentController from "../baseComponent.controller";
import { SourceInspectionDomain } from "./sourceInspection.domain";
import { SourceInspectionService } from "./sourceInspection.service";
import $log from 'hlog';


export class SourceInspectionCommonController extends BaseComponentController {
   
    receiver: any;
    inspStatus: any;
    whoResp: any;
    whoModified: any;
    lotQty: any;
    risn: any;
    businessUnit: any;



    constructor(name: string,public sourceInspectionService: SourceInspectionService,public domain: SourceInspectionDomain,
        tipSharedService: TipSharedService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);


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
        this.domain.headerData.risn = rowData.risn;
        this.domain.headerData.businessUnit = rowData.businessUnit;
    }

    getNum() {
        return this.receiver;
    }




   
}