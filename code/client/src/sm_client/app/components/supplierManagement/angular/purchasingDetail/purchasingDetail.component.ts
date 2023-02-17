import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { PurchasingDetailCommonController } from "./purchasingDetailCommon.controller";
import { PurchasingDetailDomain } from "./purchasingDetail.domain";
import { PurchasingDetailService } from "./purchasingDetail.service";
import { TabInfo } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";

@Component({
    selector: 'purchasing-detail',
    templateUrl: './purchasingDetail.html',
})

export class PurchasingDetail extends PurchasingDetailCommonController implements OnInit, OnDestroy{
    purchasingDetailService: PurchasingDetailService;
    dataService: DataService;
    domain: PurchasingDetailDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];

    hasOracleInterface: boolean;

    constructor(purchasingDetailService: PurchasingDetailService, dataService: DataService, purchasingDetailDomain: PurchasingDetailDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("purchasingDetail", dataService, uiRouter, purchasingDetailDomain, tipSharedService, purchasingDetailService);
        
        this.purchasingDetailService = purchasingDetailService;
        this.dataService = dataService;
        this.domain = purchasingDetailDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;

        this.hasOracleInterface = true;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

    trackTabBy(index: number, item: TabInfo) {
		return item.url;
	}
}