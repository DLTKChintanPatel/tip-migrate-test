import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { WarehouseCommonController } from "../warehouseCommon.controller";
import { WarehouseDomain } from "../warehouse.domain";
import { WarehouseQueryService } from "./warehouseQuery.service";

@Component({
    selector: 'warehouse-query',
    templateUrl: './warehouseQuery.html',
})

export class WarehouseQuery extends WarehouseCommonController implements OnInit, OnDestroy{
    warehouseQueryService: WarehouseQueryService;
    dataService: DataService;
    domain: WarehouseDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];

    constructor(warehouseQueryService: WarehouseQueryService, dataService: DataService, warehouseDomain: WarehouseDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("warehouseQuery", dataService, uiRouter, warehouseDomain, tipSharedService);
        this.warehouseQueryService = warehouseQueryService;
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