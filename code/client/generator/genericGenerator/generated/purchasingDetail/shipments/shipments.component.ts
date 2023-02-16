import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { PurchasingDetailCommonController } from "../purchasingDetailCommon.controller";
import { PurchasingDetailDomain } from "../purchasingDetail.domain";
import { ShipmentsService } from "./shipments.service";

@Component({
    selector: 'shipments',
    templateUrl: './shipments.html',
})

export class Shipments extends PurchasingDetailCommonController implements OnInit, OnDestroy{
    shipmentsService: ShipmentsService;
    dataService: DataService;
    domain: PurchasingDetailDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];

    constructor(shipmentsService: ShipmentsService, dataService: DataService, purchasingDetailDomain: PurchasingDetailDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("shipments", dataService, uiRouter, purchasingDetailDomain, tipSharedService);
        this.shipmentsService = shipmentsService;
        this.dataService = dataService;
        this.domain = purchasingDetailDomain;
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