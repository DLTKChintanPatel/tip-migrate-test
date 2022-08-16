import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { WarehouseCommonController } from "../warehouseCommon.controller";
import { WarehouseDomain } from "../warehouse.domain";
import { WarehousePartNumberService } from "./warehousePartNumber.service";

@Component({
    selector: 'warehouse-part-number',
    templateUrl: './warehousePartNumber.html',
})

export class WarehousePartNumber extends WarehouseCommonController implements OnInit, OnDestroy{
    warehousePartNumberService: WarehousePartNumberService;
    dataService: DataService;
    domain: WarehouseDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];

    constructor(warehousePartNumberService: WarehousePartNumberService, dataService: DataService, warehouseDomain: WarehouseDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("warehousePartNumber", dataService, uiRouter, warehouseDomain, tipSharedService);
        this.warehousePartNumberService = warehousePartNumberService;
        this.dataService = dataService;
        this.domain = warehouseDomain;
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