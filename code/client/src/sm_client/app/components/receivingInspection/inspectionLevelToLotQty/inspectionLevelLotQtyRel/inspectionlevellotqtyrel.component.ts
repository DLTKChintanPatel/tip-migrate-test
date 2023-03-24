import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { InspectionLevelToLotQtyCommonController } from "../inspectionLevelToLotQtyCommon.controller";
import { InspectionLevelToLotQtyDomain } from "../inspectionLevelToLotQty.domain";
import { InspectionlevellotqtyrelService } from "./inspectionlevellotqtyrel.service";

@Component({
    selector: 'inspectionlevellotqtyrel',
    templateUrl: './inspectionlevellotqtyrel.html',
})

export class Inspectionlevellotqtyrel extends InspectionLevelToLotQtyCommonController implements OnInit, OnDestroy{
    inspectionlevellotqtyrelService: InspectionlevellotqtyrelService;
    dataService: DataService;
    domain: InspectionLevelToLotQtyDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];

    constructor(inspectionlevellotqtyrelService: InspectionlevellotqtyrelService, dataService: DataService, inspectionLevelToLotQtyDomain: InspectionLevelToLotQtyDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("inspectionlevellotqtyrel", dataService, uiRouter, inspectionLevelToLotQtyDomain, tipSharedService);
        this.inspectionlevellotqtyrelService = inspectionlevellotqtyrelService;
        this.dataService = dataService;
        this.domain = inspectionLevelToLotQtyDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}