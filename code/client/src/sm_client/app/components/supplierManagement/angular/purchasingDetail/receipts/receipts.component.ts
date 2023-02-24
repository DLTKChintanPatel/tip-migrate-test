import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { PurchasingDetailCommonController } from "../purchasingDetailCommon.controller";
import { PurchasingDetailDomain } from "../purchasingDetail.domain";
import { ReceiptsService } from "./receipts.service";
import { PurchasingDetailService } from "../purchasingDetail.service";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";

@Component({
    selector: 'receipts',
    templateUrl: './receipts.html',
})

export class Receipts extends PurchasingDetailCommonController implements OnInit, OnDestroy, AfterViewInit{
    receiptsService: ReceiptsService;
    dataService: DataService;
    domain: PurchasingDetailDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];
    purchasingDetailService: PurchasingDetailService;

    receiptsList: any[];
    gridContainer: string;
    purchaseReceiptsGenericName: string;

    gridConfig: any;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    gridHelper: any;

    constructor(receiptsService: ReceiptsService, dataService: DataService, purchasingDetailDomain: PurchasingDetailDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService,
                purchasingDetailService: PurchasingDetailService) {
        super("receipts", dataService, uiRouter, purchasingDetailDomain, tipSharedService, purchasingDetailService);
        this.receiptsService = receiptsService;
        this.dataService = dataService;
        this.domain = purchasingDetailDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;

        this.receiptsList = this.purchasingDetailService.currentPOLine ? this.purchasingDetailService.currentPOLine.receipts : [];

        this.gridContainer = 'gridContainer';
        this.purchaseReceiptsGenericName = this.enums.SUPPLIER_PURCHASE_RECEIPT_GENERIC_NAME;
        let self = this;
       
        //this.gridcanedit = false;
        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', () => {
            self.vari = self.dataService.returnLanguage();
        });
        this.subscribeToEventQueueService(this.domain, 'PO_RECORD_CHANGED', () => {
            // $scope.$apply(() => {
                this.receiptsList = this.purchasingDetailService.currentPOLine.receipts;
                let dataGrid = this.dataGrid.getGridInstance();
                if (dataGrid) {
                    dataGrid.refresh();
                }
            // });
        });
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.gridHelper = new GridHelper(this.dataService, this.gridContainer, this.purchaseReceiptsGenericName, this.dataGrid.getGridInstance());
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
        let gridConfig = 
        
        GridComponent.getGridDefaultConfig(this.gridContainer);

        gridConfig['columns'] = this.receiptsService.getReceiptsGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;

        // gridConfig['stateStoring'] = initGridStateStoring(this, this.gridContainer, this.purchaseReceiptsGenericName);
        // gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.gridContainer, this.purchaseReceiptsGenericName, this.gridConfigList, this.vari[0]);
        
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