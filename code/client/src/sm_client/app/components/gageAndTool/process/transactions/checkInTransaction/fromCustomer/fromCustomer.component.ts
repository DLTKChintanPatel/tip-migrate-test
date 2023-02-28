// LINT_TAG 56E6EE9DE01BD513FA891DB677A021D423F62232B03638F02EB83375F273A30A
'use strict';
import CheckInTransactionController from '../checkInTransaction.controller';
import TreeListController from "../../../../../treeList/treeList.controller";
import { getTreeListInstance } from "../../../../../treeList/treeList.controller";
import { openCustomerFindForm } from '../../../../../common/customerFindForm/customerFindForm.controller';
import { openContractFindForm } from '../../../../../common/contractFindForm/contractFindForm.controller';
import { openStockRoomLocFindForm } from '../../../../../common/stockRoomLocFindForm/stockRoomLocFindForm.controller';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CheckInTransactionCommonController } from '../checkInTransactionCommon.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CheckInTransactionDomain } from '../checkInTransaction.domain';
import { CheckInTransactionService } from '../checkInTransaction.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { CheckInTransactionFromCustomerService } from './fromCustomer.service';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import dxTreeList, { Node } from 'devextreme/ui/tree_list';
import { GtType } from 'src/sm_client/app/common/dataservice/domain/gtType.model';
import { GtTransactionInFromCustomerDTO } from 'src/sm_client/app/common/dataservice/dto/gtTransactionInFromCustomerDTO.model';
import { CustomerFindFormComponent, CustomerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import lodash from 'lodash';
import { ContractFindFormComponent, ContractFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component';
import { StockRoomFindFormComponent, StockRoomFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/stockRoomFindForm/stockRoomFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { TipTreeListComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component';

@Component({
    selector: 'check-in-transaction-from-customer',
    templateUrl: './fromCustomer.html'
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
        public domain: CheckInTransactionDomain, public tipSharedService: TipSharedService) {
        super("FromCustomer", checkInTransactionService, domain, tipSharedService);
    }
    ngOnInit(): void {
        super.onInit();
        this.domain.treeListContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_IN_FROM_CUSTOMER_TREE_LIST_CONTAINER;
        this.domain.originalTreeListData = [];
        this.domain.parentIdExpr = 'testStationNum';
        this.domain.selectedRows = [];
        this.domain.treeNodesByToolNum = new Map<string, GtType>();
        this.domain.childList = new Map<string, any[]>();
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
        this.domain.treeListComponent = this.treeListComponent;
        this.loadTreeList();
    }

    loadTreeList(): void {
        this.convertStringToDateForListData([ "statusCodeDate", "recalcCalStatusDate", "contractAuthDate", "contractPostDate", "calDueDate" ]);
        this.generateTree();
        this.domain.treeListConfig = this.getTreeListConfig(this.checkInTransactionFromCustomerService.getTreeListColumns(this.vari[0]));
    }

    saveChanges(): void {
        let treeList: dxTreeList = this.domain.treeListComponent.getTreeListInstance();
        let gridRow: GtTransactionInFromCustomerDTO /* TODO: type check */ = treeList.getNodeByKey(this.domain.currentSelectedKey).data;
        gridRow.customerNumber = this.domain.currentSelectedRecord.customerNumber;
        gridRow.customerName = this.domain.currentSelectedRecord.customerName;
        gridRow.owningContract = this.domain.currentSelectedRecord.owningContract;
        gridRow.programCode = this.domain.currentSelectedRecord.programCode;
        gridRow.receivingDocument = this.domain.currentSelectedRecord.receivingDocument;
        gridRow.contractAuthDoc = this.domain.currentSelectedRecord.contractAuthDoc;
        gridRow.location = this.domain.currentSelectedRecord.location;
        gridRow.contractAuthDate = this.domain.currentSelectedRecord.contractAuthDate;
        gridRow.contractPostDate = this.domain.currentSelectedRecord.contractPostDate;
        gridRow.calDueDate = this.domain.currentSelectedRecord.calDueDate;
        super.cancelChanges();
    }

    openCustomerFindForm(): void {
        showModal('customerQuery');
        // openCustomerFindForm(this);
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
        // openContractFindForm(this);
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
        // openStockRoomLocFindForm(this);
        this.stockRoomFindFormComponent.loadComponent().then(component => {
            component.showFindForm(false);
        })
    }
    
    stockRoomLocFindFormGridClickOK(data: StockRoomFindFormEvent) {
        this.domain.currentSelectedRecord.location = data[0].stockRoom/* data[0].location */;
        this.valueChanged();
        hideModal('stockRoomFamilyQuery');
    }
}
