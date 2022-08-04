import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { WarehouseCommonController } from "./warehouseCommon.controller";
import { WarehouseDomain } from "./warehouse.domain";
import { WarehouseService } from "./warehouse.service";

@Component({
    selector: 'warehouse',
    templateUrl: './warehouse.html',
})

export class Warehouse extends WarehouseCommonController implements OnInit, OnDestroy{
    warehouseService: WarehouseService;
    dataService: DataService;
    domain: WarehouseDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];

    constructor(warehouseService: WarehouseService, dataService: DataService, warehouseDomain: WarehouseDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("warehouse", dataService, uiRouter, warehouseDomain, tipSharedService);
        
        this.warehouseService = warehouseService;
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