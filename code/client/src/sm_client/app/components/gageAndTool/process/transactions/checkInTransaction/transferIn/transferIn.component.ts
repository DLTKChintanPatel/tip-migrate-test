// LINT_TAG 490BA516F998592F015A124FDB7605063948D12DD654DC101C94D83506AA9D20
'use strict';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CheckInTransactionCommonController } from '../checkInTransactionCommon.controller';
import { CheckInTransactionTransferInService } from './transferIn.service';
import { CheckInTransactionService } from '../checkInTransaction.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { StockRoomFindFormComponent, StockRoomFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/stockRoomFindForm/stockRoomFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { CheckInTransactionDomain, GridRecordInterface } from '../checkInTransaction.domain';
import { TipTreeListComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component';
import dxTreeList from "devextreme/ui/tree_list";
import { TipTreeListHelper } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list-helper';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'check-in-transaction-transfer-in',
    templateUrl: './transferIn.html',
    standalone: true,
    imports: [
    TipTreeListComponent,
    TipDateFieldModule,
    FormsModule,
    CommonModule,
    DateFieldComponent,
    StockRoomFindFormComponent
  ],
    
})
export class CheckInTranssactionTransferInComponent extends CheckInTransactionCommonController implements OnInit, OnDestroy, AfterViewInit {
    messageDialogBoxService: MessageDialogBoxService;
    stockRoomFindFormComponent = new LazyLoadedChildHelper<StockRoomFindFormComponent>();
    @ViewChild(StockRoomFindFormComponent) set stockRoomFindFormInit(element: StockRoomFindFormComponent) {
        this.stockRoomFindFormComponent.componentSetter(element);
    }
    
    @ViewChild(TipTreeListComponent) treeListComponent: TipTreeListComponent;
    constructor(public checkInTransactionService: CheckInTransactionService, public checkInTransactionTransferInService: CheckInTransactionTransferInService,
            public domain: CheckInTransactionDomain, public tipSharedService: TipSharedService) {
        super("TransferIn", checkInTransactionService, domain, tipSharedService);
    }
    ngOnInit(): void {
        super.onInit();
        this.domain.treeListContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_IN_TRANSFER_IN_TREE_LIST_CONTAINER;
        this.domain.treeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.GT_IN_TRANSFER_IN_TREE_LIST_GENERIC_NAME;
        this.domain.originalTreeListData = [];
        this.domain.parentIdExpr = 'testStationNum';
        this.domain.selectedRows = [];
        this.domain.treeNodesByToolNum = new Map<string, GridRecordInterface>();
        this.domain.childList = new Map<string, GridRecordInterface[]>();
        this.domain.visited = new Map<string, boolean>();
        this.domain.header = {
            ...this.domain.currentUserData
        };
        this.domain.statusList = ['TO'];
        this.domain.requestingEmployee = {...this.domain.currentUserData};
        this.domain.currentSelectedRecord = {};
        this.domain.currentCustomerFindFormField = '';
        this.domain.screenName = "TransferIn";
        this.domain.currentName = "transferIn";
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.domain.treeHelper = new TipTreeListHelper(this.angularDataService, this.domain.treeListContainer, this.domain.treeListGenericName, this.treeListComponent.getTreeListInstance());
        this.domain.treeListComponent = this.treeListComponent;
        this.loadTreeList();
    }

    loadTreeList(): void {
        this.convertStringToDateForListData(["calDueDate", "statusCodeDate", "recalcCalStatusDate", "outDate"]);
        this.generateTree();
        this.domain.treeListConfig = this.getTreeListConfig(this.checkInTransactionTransferInService.getTreeListColumns(this.vari[0]));
    }

    saveChanges(): void {
        let treeList: dxTreeList<GridRecordInterface, string> = this.domain.treeListComponent.getTreeListInstance();
        let gridRow: GridRecordInterface = treeList.getNodeByKey(this.domain.currentSelectedKey).data;
        gridRow.calDueDate = this.domain.currentSelectedRecord.calDueDate;
        this.domain.selectedRows.forEach(row => {
            row.location = this.domain.currentSelectedRecord.location;
            row.inLocation = this.domain.currentSelectedRecord.location;
            this.loadStockRoomLocation(row);
        });
        super.cancelChanges();
    }

    openStockRoomLocFindForm(): void {
        showModal('stockRoomFamilyQuery');
        this.stockRoomFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        })
    }
    
    stockRoomLocFindFormGridClickOK(data: StockRoomFindFormEvent): void {
        this.domain.currentSelectedRecord.location = data[0].stockRoom;
        this.valueChanged();
        hideModal('stockRoomFamilyQuery');
    }

}
