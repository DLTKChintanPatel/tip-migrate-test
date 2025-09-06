import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { PurchasingDetailCommonController } from "../purchasingDetailCommon.controller";
import { PurchasingDetailDomain } from "../purchasingDetail.domain";
import { ReceiptsService } from "./receipts.service";
import { PurchasingDetailService } from "../purchasingDetail.service";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";

@Component({
    selector: 'receipts',
    templateUrl: './receipts.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],})

export class Receipts extends PurchasingDetailCommonController implements OnInit, OnDestroy, AfterViewInit{
    receiptsService: ReceiptsService;
    angularDataService: AngularDataService;
    domain: PurchasingDetailDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    purchasingDetailService: PurchasingDetailService;
    receiptsList: any[];
    gridContainer: string;
    purchaseReceiptsGenericName: string;
    gridConfig: TipGridConfig<any>;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    gridHelper: GridHelper;
    warningMessage: any;

    constructor(receiptsService: ReceiptsService, angularDataService: AngularDataService, purchasingDetailDomain: PurchasingDetailDomain,
                messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService,
                purchasingDetailService: PurchasingDetailService, router: Router) {
        super("receipts", angularDataService, navigationService, purchasingDetailDomain, tipSharedService, purchasingDetailService, router);
        this.receiptsService = receiptsService;
        this.angularDataService = angularDataService;
        this.domain = purchasingDetailDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
        this.receiptsList = this.purchasingDetailService.currentPOLine ? this.purchasingDetailService.currentPOLine.receipts : [];
        this.gridContainer = 'gridContainer';
        this.purchaseReceiptsGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_PURCHASE_RECEIPT_GENERIC_NAME;
        let self = this;
        this.getRecieptData();
        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', () => {
            self.vari = self.angularDataService.returnLanguage();
        });
        this.subscribeToEventQueueService(this.domain, 'PO_RECORD_CHANGED', () => {
            this.getRecieptData();
        });
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.purchaseReceiptsGenericName, this.dataGrid.getGridInstance());
        let self = this;
        if (this.vari) {
            this.gridConfig = this.listGridConfig();
        } else {
            this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', () => {
                self.vari = self.angularDataService.returnLanguage();
                self.gridConfig = self.listGridConfig();
            });
        }
    }

    listGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        gridConfig['columns'] = this.receiptsService.getReceiptsGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getRecieptData(){
        this.purchasingDetailService.getPurchasingDetailReceipts(this.purchasingDetailService.origPoLine).subscribe((data) => {
            let message = data.message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                }
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
               
            }else{
                this.purchasingDetailService.currentPOLine.receipts = data.receipts;
                this.receiptsList = data.receipts;
                
            }
        });
    }
}// Missing CommonModule export
