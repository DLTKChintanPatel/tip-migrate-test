// LINT_TAG 490BA516F998592F015A124FDB7605063948D12DD654DC101C94D83506AA9D20
'use strict';
import CheckInTransactionController from '../checkInTransaction.controller';
import TreeListController from "../../../../../treeList/treeList.controller";
import {getTreeListInstance} from "../../../../../treeList/treeList.controller";
import {openStockRoomLocFindForm} from '../../../../../common/stockRoomLocFindForm/stockRoomLocFindForm.controller';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CheckInTransactionCommonController } from '../checkInTransactionCommon.controller';
import { CheckInTransactionTransferInService } from './transferIn.service';
import { CheckInTransactionService } from '../checkInTransaction.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { MessageDialogBoxAngularService } from 'src/sm_client/app/components/messageDialogBoxAngular/messageDialogBoxAngular.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { GtType } from 'src/sm_client/app/common/dataservice/domain/gtType.model';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { StockRoomFindFormComponent, StockRoomFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/stockRoomFindForm/stockRoomFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { CheckInTransactionDomain } from '../checkInTransaction.domain';
import { TipTreeListComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component';

@Component({
    selector: 'check-in-transaction-transfer-in',
    templateUrl: './transferIn.html',
})
export class CheckInTranssactionTransferInComponent extends CheckInTransactionCommonController implements OnInit, OnDestroy, AfterViewInit {
    messageDialogBoxAngularService: MessageDialogBoxAngularService;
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
        this.domain.originalTreeListData = [];
        this.domain.parentIdExpr = 'testStationNum';
        this.domain.selectedRows = [];
        this.domain.treeNodesByToolNum = new Map<string, GtType>();
        this.domain.childList = new Map<string, any[]>();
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
        this.domain.treeListComponent = this.treeListComponent;
        this.loadTreeList();
    }

    loadTreeList(): void {
        this.convertStringToDateForListData(["calDueDate", "statusCodeDate", "recalcCalStatusDate", "outDate"]);
        this.generateTree();
        this.domain.treeListConfig = this.getTreeListConfig(this.checkInTransactionTransferInService.getTreeListColumns(this.vari[0]));
    }

    saveChanges(): void {
        let treeList = getTreeListInstance(this.domain.treeListContainer);
        let gridRow = treeList.getNodeByKey(this.domain.currentSelectedKey).data;
        gridRow.calDueDate = this.domain.currentSelectedRecord.calDueDate;
        gridRow.location = this.domain.currentSelectedRecord.location;
        super.cancelChanges();
    }

    openStockRoomLocFindForm(): void {
        showModal('stockRoomFamilyQuery');
        // openStockRoomLocFindForm(this);
        this.stockRoomFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        })
    }
    
    stockRoomLocFindFormGridClickOK(data: StockRoomFindFormEvent): void {
        this.domain.currentSelectedRecord.location = /* data[0].location */ data[0].stockRoom;
        this.valueChanged();
        hideModal('stockRoomFamilyQuery');
    }

}
