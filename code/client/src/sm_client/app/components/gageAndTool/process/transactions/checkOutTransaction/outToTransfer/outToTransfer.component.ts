// LINT_TAG 2D660062117C51BB1D824303DEF6A6373FAE849108DD1D1D88FBDBE5E5A307E5
'use strict';

import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { DxHtmlEditorComponent } from "devextreme-angular";
import dxTreeList from "devextreme/ui/tree_list";
import moment from "moment";
import { AcGtAccess } from "src/sm_client/app/common/dataservice/domain/acGtAccess.model";
import { SecGrpRelListRequestDTO } from "src/sm_client/app/common/dataservice/dto/secGrpRelListRequestDTO.model";
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { TipTreeListComponent } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { CheckOutTransactionDomain, OriginalTreeListDataInterface } from "../checkOutTransaction.domain";
import { CheckOutTransactionService } from "../checkOutTransaction.service";
import { CheckOutTransactionCommonController } from "../checkOutTransactionCommon.controller";
import { outToTransferService } from "./outToTransfer.service";

@Component({
    selector: 'out-to-transfer',
    templateUrl: './outToTransfer.html'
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
        this.domain.treeListContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_OUT_TO_CUSTOMER_TREE_LIST_CONTAINER;
        this.domain.originalTreeListData = [];
        this.parentIdExpr = 'testStationNum';
        this.domain.selectedRows = [];
        this.domain.treeNodesByToolNum = new Map<string, OriginalTreeListDataInterface>();
        this.domain.childList = new Map<string, OriginalTreeListDataInterface[]>();
        this.domain.visited = new Map<string, boolean>();
        this.domain.header = {};
        this.domain.header.loginId = this.userData.loginId;
        this.domain.requestingEmployee = {};
        this.currentSelectedRecord = {};
        this.currentCustomerFindFormField = '';
        this.domain.screenName = "OutToTransfer";
        this.domain.outToTransferInfo = {};
        this.domain.outToTransferInfo.dateTransferOut = this.domain.transactionDate ? new Date(this.domain.transactionDate).toString() : null;
        // this.loadAssetStatus();
        // this.domain.header.loginId = this.userData.loginId;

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
        this.domain.treeListComponent = this.treeListComponent;
        this.loadTreeList();
        this.loadToolTypeStockRoomCombination();
        this.setEditorConfig();
    }

    // loadAssetStatus() {
    //     let params = {
    //         "businessUnit": this.userData.businessUnit
    //     };
    //     this.dataService.getAssetStatusList(params).then(data => {
    //         if (data.message) {
    //             this.showWarningMessage(data.message);
    //         } else {
    //             this.assetStatusList = data.statusList ? data.statusList : [];
    //             this.assetStatusList = this.assetStatusList.map(row => row.gtStatusCode).sort();
    //         }
    //     });
    // }

    loadTreeList(): void {
        this.convertStringToDateForListData([ "outDate", "dueDate", "calDueDate" ]);
        this.generateTree();
        this.treeListConfig = this.getTreeListConfig(this.outToTransferService.getTreeListColumns(this.vari[0]));
    }

    saveChanges(): void {
        let treeList: dxTreeList<OriginalTreeListDataInterface, string> = this.domain.treeListComponent.getTreeListInstance();
        let gridRow: OriginalTreeListDataInterface = treeList.getNodeByKey(this.currentSelectedRecord.toolNum).data;

        // gridRow.calDueDate = this.currentSelectedRecord.calDueDate;
        // gridRow.location = this.currentSelectedRecord.location;

        // gridRow.gtStatusCode = this.currentSelectedRecord.gtStatusCode;
        // gridRow.assetCriticalityCode = this.currentSelectedRecord.assetCriticalityCode;
        // gridRow.priority = this.currentSelectedRecord.priority;
        // gridRow.maintenanceDetailsUpdated = true;
        super.cancelChanges();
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

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        editorConfig.readOnly = !this.domain.byTransCommentEditable;
        editorConfig.bindingOptions = {
            "value":    this.domain.outToTransferInfo.commentsText,
            "readOnly": !this.domain.byTransCommentEditable,
            "disabled": false
        };
        setHtmlConfigToComponent(this.checkOutCommentsHtmlEditorComponent, editorConfig);
    }
}
