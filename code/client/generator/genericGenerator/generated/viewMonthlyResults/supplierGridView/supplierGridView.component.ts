import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { ViewMonthlyResultsCommonController } from "../viewMonthlyResultsCommon.controller";
import { ViewMonthlyResultsDomain } from "../viewMonthlyResults.domain";
import { SupplierGridViewService } from "./supplierGridView.service";

@Component({
    selector: 'supplier-grid-view',
    templateUrl: './supplierGridView.html',
})

export class SupplierGridView extends ViewMonthlyResultsCommonController implements OnInit, OnDestroy{
    supplierGridViewService: SupplierGridViewService;
    dataService: DataService;
    domain: ViewMonthlyResultsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];

    constructor(supplierGridViewService: SupplierGridViewService, dataService: DataService, viewMonthlyResultsDomain: ViewMonthlyResultsDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("supplierGridView", dataService, uiRouter, viewMonthlyResultsDomain, tipSharedService);
        this.supplierGridViewService = supplierGridViewService;
        this.dataService = dataService;
        this.domain = viewMonthlyResultsDomain;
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