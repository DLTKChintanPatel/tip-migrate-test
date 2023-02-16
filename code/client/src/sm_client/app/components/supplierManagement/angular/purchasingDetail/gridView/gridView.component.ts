import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { PurchasingDetailCommonController } from "../purchasingDetailCommon.controller";
import { PurchasingDetailDomain } from "../purchasingDetail.domain";
import { GridViewService } from "./gridView.service";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { PurchasingDetailService } from "../purchasingDetail.service";

@Component({
    selector: 'grid-view',
    templateUrl: './gridView.html',
})

export class GridView extends PurchasingDetailCommonController implements OnInit, OnDestroy{
    gridViewService: GridViewService;
    dataService: DataService;
    domain: PurchasingDetailDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];
    purchasingDetailService: PurchasingDetailService;

    fromName: string;
    selectMode : string;
    routeCode: string;
    inspectionRequired: any; //TODO
    gridContainer: string;
    purchaseGridGenericName: string;

    massUpdateRecords: any[];
    gridConfig: any;
    routeCodeList: any[];

    constructor(gridViewService: GridViewService, dataService: DataService, purchasingDetailDomain: PurchasingDetailDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService,
                purchasingDetailService: PurchasingDetailService) {
        super("gridView", dataService, uiRouter, purchasingDetailDomain, tipSharedService);
        this.gridViewService = gridViewService;
        this.dataService = dataService;
        this.domain = purchasingDetailDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
        this.purchasingDetailService = purchasingDetailService;

        this.fromName = tipSharedService.rootScope.previousState;
        //this.timeout = $timeout;
        $log.info("previous state: " + this.fromName);
        this.selectMode = 'single';

        this.routeCode = "";
        this.inspectionRequired = null;

        this.gridContainer = 'gridViewContainer';
        this.purchaseGridGenericName = this.enums.SUPPLIER_PURCHASE_GRID_GENERIC_NAME;
        let self = this;
        if (this.vari) {
            this.gridConfig = this.listGridConfig(this.vari);
        } else {
            this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', () => {
                self.vari = self.dataService.returnLanguage();
                self.gridConfig = self.listGridConfig(self.vari);
            });
        }
        //this.gridcanedit = false;
        this.massUpdateRecords = [];
        this.routeCodeList = this.purchasingDetailService.routeCodeList;
        this.purchasingDetailService.multipleSelection = false;

        this.subscribeToEventQueueService(this.domain, 'PO_RECORD_CHANGED', () => {
            self.changeSelectedRow();
        });

        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', () => {
            self.vari = self.dataService.returnLanguage();
        });

        this.subscribeToEventQueueService(this.domain, 'RECORD_DELETED', () => {
            self.createMapSource();
        });

        $log.info('gvc:poLineList-' + this.purchasingDetailService.poLineList.length);
        if ( !this.purchasingDetailService.listLoaded || !this.fromName.startsWith("app.suppliermanagement.angularpurchasingdetail") ) {
            $log.info("suppliers: " + this.dataService.getUser().getUserData().suppliers.length);
            this.purchasingDetailService.getDefaultPurchaseData(this.dataService.getUser().getUserData());
        }

        this.createMapSource();

        this.purchasingDetailService.firstLoad = true;
        this.purchasingDetailService.shipFirst = false;
        this.purchasingDetailService.shipPrev = false;
        this.purchasingDetailService.shipNext = false;
        this.purchasingDetailService.shipLast = false;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    listGridConfig(vari) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        return gridConfig;
    }

    changeSelectedRow(){

    }

    createMapSource() {

    }
}