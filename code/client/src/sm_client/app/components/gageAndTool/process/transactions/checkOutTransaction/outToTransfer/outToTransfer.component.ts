// LINT_TAG 2D660062117C51BB1D824303DEF6A6373FAE849108DD1D1D88FBDBE5E5A307E5
'use strict';

import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { DxHtmlEditorComponent } from "devextreme-angular";
import { AcGtAccess } from "src/sm_client/app/common/dataservice/domain/acGtAccess.model";
import { GtTransUseInfoObj } from "src/sm_client/app/common/dataservice/domain/gtTransUseInfoObj.model";
import { SecGrpRelListRequestDTO } from "src/sm_client/app/common/dataservice/dto/secGrpRelListRequestDTO.model";
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { TipTreeListComponent } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { CheckOutTransactionDomain } from "../checkOutTransaction.domain";
import { CheckOutTransactionService } from "../checkOutTransaction.service";
import { CheckOutTransactionCommonController } from "../checkOutTransactionCommon.controller";
import { outToTransferService } from "./outToTransfer.service";
import { TipTreeListHelper } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list-helper';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TipDateFieldComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component';

@Component({
    selector: 'out-to-transfer',
    templateUrl: './outToTransfer.html',
    standalone: true,
    imports: [
    TipTreeListComponent,
    TipDateFieldModule,
    FormsModule,
    CommonModule,
        DxHtmlEditorModule,    TipDateFieldComponent
  ],
    
})

export class OutToTransferComponent extends CheckOutTransactionCommonController implements OnInit, OnDestroy, AfterViewInit {
    gtTypeStockRoomList: AcGtAccess[];
    selectedAssetTypeAndStockRoom: AcGtAccess;

    @ViewChild(TipTreeListComponent) treeListComponent: TipTreeListComponent;
    @ViewChild("checkOutTransferCommentsContainer") checkOutCommentsHtmlEditorComponent: DxHtmlEditorComponent;
    
    constructor(public checkOutTransactionService: CheckOutTransactionService, public outToTransferService: outToTransferService,
        public domain: CheckOutTransactionDomain, public tipSharedService: TipSharedService) {
        super("OutToTransfer", checkOutTransactionService, domain, tipSharedService);

    }
    ngOnInit(): void {
        super.onInit();
        this.domain.treeListContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_OUT_TRANSFER_IN_TREE_LIST_CONTAINER;
        this.domain.treeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.GT_OUT_TRANSFER_OUT_TREE_LIST_GENERIC_NAME;
        this.domain.originalTreeListData = [];
        this.parentIdExpr = 'testStationNum';
        this.domain.selectedRows = [];
        this.domain.treeNodesByToolNum = new Map<string, GtTransUseInfoObj>();
        this.domain.childList = new Map<string, GtTransUseInfoObj[]>();
        this.domain.visited = new Map<string, boolean>();
        this.domain.header = {};
        this.domain.header.loginId = this.userData.loginId;
        this.domain.requestingEmployee = {};
        this.currentSelectedRecord = {};
        this.currentCustomerFindFormField = '';
        this.domain.screenName = "OutToTransfer";
        this.domain.outToTransferInfo = {};
        this.domain.outToTransferInfo.dateTransferOut = this.domain.transactionDate ? new Date(this.domain.transactionDate).toString() : null;

        this.subscribeToEventQueueService(this.domain, 'GT_CANCEL_TRANSACTION_CHECK_OUT', () => {
            this.loadToolTypeStockRoomCombination();
        });

        this.subscribeToEventQueueService(this.domain, 'GT_SCREEN_RESET', () => {
            this.selectUserAssetType();
        });
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.domain.treeHelper = new TipTreeListHelper(this.angularDataService, this.domain.treeListContainer, this.domain.treeListGenericName, this.treeListComponent.getTreeListInstance());
        this.domain.treeListComponent = this.treeListComponent;
        this.loadTreeList();
        this.loadToolTypeStockRoomCombination();
        this.setEditorConfig();
    }

    loadTreeList(): void {
        this.convertStringToDateForListData([ "outDate", "dueDate", "calDueDate" ]);
        this.generateTree();
        this.treeListConfig = this.getTreeListConfig(this.outToTransferService.getTreeListColumns(this.vari[0]));
    }

    loadToolTypeStockRoomCombination(): void {
        let params: SecGrpRelListRequestDTO = {
            "businessUnit":      this.userData.businessUnit,
            "securityGroup":     this.userData.securityGroups[0],
            "securityGroupList": this.userData.securityGroups
        };
        this.outToTransferService.getSecGrpToGtTypeRelList(params)
            .subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gtTypeStockRoomList = data.securityGrpToGtTypeRelListAllGroups || [];
                    if (this.domain.gtPwAdmin.allowToolTypeTransfer === 'F') {
                        this.gtTypeStockRoomList = this.gtTypeStockRoomList.filter(row=> row.gtype == this.userData.gtData.gtype);
                    }
                    let item: AcGtAccess = this.gtTypeStockRoomList.find(current => current.gtype == this.userData.gtData.gtype && current.stockRoom == this.userData.gtData.stockRoom);
                    this.selectedAssetTypeAndStockRoom = item;
                    this.domain.outToTransferInfo.newToolType = this.userData.gtData.gtype;
                    this.domain.outToTransferInfo.newStockRoom = this.userData.gtData.stockRoom;
                }
            });
    }

    updateSockRoomList(): void {
        this.domain.outToTransferInfo.newToolType = this.selectedAssetTypeAndStockRoom.gtype;
        this.domain.outToTransferInfo.newStockRoom = this.selectedAssetTypeAndStockRoom.stockRoom;
    }

    selectUserAssetType(): void {
        let item: AcGtAccess = this.gtTypeStockRoomList.find(current => current.gtype == this.userData.gtData.gtype && current.stockRoom == this.userData.gtData.stockRoom);
        this.selectedAssetTypeAndStockRoom = item;
        this.domain.outToTransferInfo.newToolType = this.userData.gtData.gtype;
        this.domain.outToTransferInfo.newStockRoom = this.userData.gtData.stockRoom;
    }

    setEditorConfig(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        editorConfig.bindingOptions = {
            "disabled": false
        };
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.checkOutCommentsHtmlEditorComponent, editorConfig);
    }
}
