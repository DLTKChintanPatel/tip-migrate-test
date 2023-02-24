import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { PurchasingDetailCommonController } from "../purchasingDetailCommon.controller";
import { PurchasingDetailDomain } from "../purchasingDetail.domain";
import { ShipmentsService } from "./shipments.service";
import { PurchasingDetailService } from "../purchasingDetail.service";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";

@Component({
    selector: 'shipments',
    templateUrl: './shipments.html',
})

export class Shipments extends PurchasingDetailCommonController implements OnInit, OnDestroy, AfterViewInit{
    shipmentsService: ShipmentsService;
    dataService: DataService;
    domain: PurchasingDetailDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];
    purchasingDetailService: PurchasingDetailService;

    shipmentsList: any[];
    gridContainer: string;
    shipmentsGenericName: string;

    gridConfig: any;
    gridHelper: any;
    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(shipmentsService: ShipmentsService, dataService: DataService, purchasingDetailDomain: PurchasingDetailDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService,
                purchasingDetailService: PurchasingDetailService) {
        super("shipments", dataService, uiRouter, purchasingDetailDomain, tipSharedService, purchasingDetailService);
        this.shipmentsService = shipmentsService;
        this.dataService = dataService;
        this.domain = purchasingDetailDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;

        this.shipmentsList = this. purchasingDetailService.currentPOLine ? this. purchasingDetailService.currentPOLine.shipments : [];

        this.gridContainer = 'gridContainer';
        this.shipmentsGenericName = this.enums.SUPPLIER_PURCHASE_SHIPMENTS_GENERIC_NAME;
        let self = this;
      
        // this.gridcanedit = false;
        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', () => {
            self.vari = self.dataService.returnLanguage();
        });
        this.subscribeToEventQueueService(this.domain, 'PO_RECORD_CHANGED', () => {
            setTimeout(() => {
                this.shipmentsList = this. purchasingDetailService.currentPOLine.shipments;
            }, 0);
        });
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.gridHelper = new GridHelper(this.dataService, this.gridContainer, this.shipmentsGenericName, this.dataGrid.getGridInstance());
        let self = this;
        if (this.vari) {
            this.gridConfig = this.listGridConfig();
        } else {
            this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', () => {
                self.vari = self.dataService.returnLanguage();
                self.gridConfig = self.listGridConfig();
            });
        }
    }
   
    listGridConfig() {
        let self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        gridConfig['columns'] = this.shipmentsService.getShipmentsGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;

        // gridConfig['stateStoring'] = initGridStateStoring(this, this.gridContainer, this.shipmentsGenericName);
        // gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.gridContainer, this.shipmentsGenericName, this.gridConfigList, this.vari[0]);
        
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        
        return gridConfig;
    }

    // getParamBase() {
    //     let userData = this.dataService.getUser().getUserData();
    //     return {
    //         "loginId":      userData.loginId,
    //         "businessUnit": userData.businessUnit,
    //         "partNumber":   this.partNumber
    //     };
    // }
}
