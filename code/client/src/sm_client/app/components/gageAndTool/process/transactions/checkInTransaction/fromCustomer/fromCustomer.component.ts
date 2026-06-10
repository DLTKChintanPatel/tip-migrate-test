'use strict';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CheckInTransactionCommonController } from '../checkInTransactionCommon.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { CheckInTransactionDomain, GridRecordInterface } from '../checkInTransaction.domain';
import { CheckInTransactionService } from '../checkInTransaction.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { CheckInTransactionFromCustomerService } from './fromCustomer.service';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import dxTreeList from 'devextreme/ui/tree_list';
import { CustomerFindFormComponent, CustomerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import * as lodash from 'lodash';
import { ContractFindFormComponent, ContractFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component';
import { StockRoomFindFormComponent, StockRoomFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/stockRoomFindForm/stockRoomFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { TipTreeListComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component';
import { TipTreeListHelper } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list-helper';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'check-in-transaction-from-customer',
    templateUrl: './fromCustomer.html',
    standalone: true,
    imports: [
    TipTreeListComponent,
    TipDateFieldModule,
    FormsModule,
    CommonModule,
    CustomerFindFormComponent,
    ContractFindFormComponent,
    StockRoomFindFormComponent,
    TipAttributeDirectivesModule
  ],
    
})
export class CheckInTransactionFromCustomerComponent extends CheckInTransactionCommonController implements OnInit, OnDestroy, AfterViewInit {
    customerNumberMRUValues: string[];
    customerFindFormComponent = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    contractFindFormComponent = new LazyLoadedChildHelper<ContractFindFormComponent>();
    stockRoomFindFormComponent = new LazyLoadedChildHelper<StockRoomFindFormComponent>();

    @ViewChild(CustomerFindFormComponent) set customerFindFormInit(element: CustomerFindFormComponent) {
        this.customerFindFormComponent.componentSetter(element);
    }
    @ViewChild(ContractFindFormComponent) set contractFindFormInit(element: ContractFindFormComponent) {
        this.contractFindFormComponent.componentSetter(element);
    }
    @ViewChild(StockRoomFindFormComponent) set stockRoomFindFormInit(element: StockRoomFindFormComponent) {
        this.stockRoomFindFormComponent.componentSetter(element);
    }

    @ViewChild(TipTreeListComponent) treeListComponent: TipTreeListComponent;
    constructor(public checkInTransactionService: CheckInTransactionService, public checkInTransactionFromCustomerService: CheckInTransactionFromCustomerService,
        public domain: CheckInTransactionDomain, public tipSharedService: TipSharedService, router: Router) {
        super("FromCustomer", checkInTransactionService, domain, tipSharedService, router);
    }
    ngOnInit(): void {
        super.onInit();
        this.domain.treeListContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_IN_FROM_CUSTOMER_TREE_LIST_CONTAINER;
        this.domain.treeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.GT_IN_FROM_CUSTOMER_TREE_LIST_GENERIC_NAME;
        this.domain.originalTreeListData = [];
        this.domain.parentIdExpr = 'testStationNum';
        this.domain.selectedRows = [];
        this.domain.treeNodesByToolNum = new Map<string, GridRecordInterface>();
        this.domain.childList = new Map<string, GridRecordInterface[]>();
        this.domain.visited = new Map<string, boolean>();
        this.domain.header = {
            ...this.domain.currentUserData
        };
        this.domain.statusList = [ 'OC' ];
        this.domain.requestingEmployee = { ...this.domain.currentUserData };
        this.domain.currentSelectedRecord = {};
        this.domain.currentCustomerFindFormField = '';
        this.domain.screenName = "FromCustomer";
        this.customerNumberMRUValues = this.tipSharedService.angularDataService.getMRUList("customerNumberMRU");
        this.domain.currentName = "fromCustomer";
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
        this.convertStringToDateForListData([ "statusCodeDate", "recalcCalStatusDate", "contractAuthDate", "contractPostDate", "calDueDate" ]);
        this.generateTree();
        this.domain.treeListConfig = this.getTreeListConfig(this.checkInTransactionFromCustomerService.getTreeListColumns(this.vari[0]));
    }

    saveChanges(): void {
        let treeList: dxTreeList< GridRecordInterface, string> = this.domain.treeListComponent.getTreeListInstance();
        let gridRow: GridRecordInterface = treeList.getNodeByKey(this.domain.currentSelectedKey).data;
        gridRow.customerNumber = this.domain.currentSelectedRecord.customerNumber;
        gridRow.customerName = this.domain.currentSelectedRecord.customerName;
        gridRow.owningContract = this.domain.currentSelectedRecord.owningContract;
        gridRow.programCode = this.domain.currentSelectedRecord.programCode;
        gridRow.receivingDocument = this.domain.currentSelectedRecord.receivingDocument;
        gridRow.contractAuthDoc = this.domain.currentSelectedRecord.contractAuthDoc;
        gridRow.contractAuthDate = this.domain.currentSelectedRecord.contractAuthDate;
        gridRow.contractPostDate = this.domain.currentSelectedRecord.contractPostDate;
        gridRow.calDueDate = this.domain.currentSelectedRecord.calDueDate;
        this.domain.selectedRows.forEach(row => {
            row.location = this.domain.currentSelectedRecord.location;
            row.inLocation = this.domain.currentSelectedRecord.location;
            this.loadStockRoomLocation(row);
        });
        super.cancelChanges();
    }

    openCustomerFindForm(): void {
        showModal('customerQuery');
        this.customerFindFormComponent.loadComponent().then(component => {
            component.showFindForm('GT', false);
        })
    }
    
    customerFindFormGridClickOK(selectedRows: CustomerFindFormEvent) {
        if (lodash.size(selectedRows) > 0) {
            this.domain.currentSelectedRecord.customerNumber = selectedRows[0].customer;
            this.domain.currentSelectedRecord.customerName = selectedRows[0].customerName;
            this.valueChanged();
        }
        hideModal('customerQuery');
    }

    openContractFindForm() {
        showModal('contractQuery');
        this.contractFindFormComponent.loadComponent().then(component => {
            component.showFindForm(false);
        })
    }
    
    contractFindFormGridClickOK(data: ContractFindFormEvent) {
        this.domain.currentSelectedRecord.owningContract = data[0].contract;
        this.valueChanged();
        hideModal('contractQuery');
    }

    openStockRoomLocFindForm() {
        showModal('stockRoomFamilyQuery');
        this.stockRoomFindFormComponent.loadComponent().then(component => {
            component.showFindForm(false);
        })
    }
    
    stockRoomLocFindFormGridClickOK(data: StockRoomFindFormEvent) {
        this.domain.currentSelectedRecord.location = data[0].stockRoom;
        this.valueChanged();
        hideModal('stockRoomFamilyQuery');
    }
}
