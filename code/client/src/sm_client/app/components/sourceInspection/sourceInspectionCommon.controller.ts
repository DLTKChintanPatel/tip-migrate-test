import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import BaseComponentController from "../baseComponent.controller";
import { TipAttachmentSettings } from "../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { SourceInspectionDomain } from "./sourceInspection.domain";
import { SourceInspectionService } from "./sourceInspection.service";
import $log from 'hlog';
import { showModal } from "../../utils/htmlComponentUtils";
import lodash from "lodash";
import { frmtDateToDate } from "../../utils/dateUtils";
import { isNullOrEmpty } from "../../utils/objectUtils";
import { GridComponent } from "../tipBasicComponents/grid/grid.component";
import { firstValueFrom } from "../../utils/observableUtils";


export class SourceInspectionCommonController extends BaseComponentController {
    receiverNum: any;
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
        this.receiverNum = rowData.receiverNum;
        this.inspStatus = rowData.inspStatus;
        this.whoResp = rowData.whoResp;
        this.whoModified = rowData.whoModified;
        this.lotQty = rowData.lotQty;
        this.risn = rowData.risn;
        this.businessUnit = rowData.businessUnit;
    }


   
}