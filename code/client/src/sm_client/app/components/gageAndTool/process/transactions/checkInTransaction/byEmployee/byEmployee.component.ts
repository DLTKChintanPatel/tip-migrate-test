// LINT_TAG 8CB86CD16A6B2B039358A1A905746F7A488F424E3E2591E15BC5531BF2586B78
'use strict';
import { CheckInTransactionService } from '../checkInTransaction.service';
import { CheckInTransactionByEmployeeService } from './byEmployee.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CheckInTransactionCommonController } from '../checkInTransactionCommon.controller';
import { CheckInTransactionDomain } from '../checkInTransaction.domain';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { GetAssetStatusListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getAssetStatusListRequestDTO.model';
import { GtStatus } from 'src/sm_client/app/common/dataservice/domain/gtStatus.model';
import dxTreeList from 'devextreme/ui/tree_list';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { StockRoomLocFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/stockRoomLocFindForm/stockRoomLocFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { AssetCriticalityFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/assetCriticalityFindForm/assetCriticalityFindForm.component';
import { StockRoomFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/stockRoomFindForm/stockRoomFindForm.component';
import { GtTransactionInByEmployeeResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtTransactionInByEmployeeResponseDTO.model';
import { GtTransactionInByEmployeeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtTransactionInByEmployeeRequestDTO.model';
import { GtType } from 'src/sm_client/app/common/dataservice/domain/gtType.model';
import { TipTreeListComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component';

@Component({
    selector: 'check-in-transaction-by-employee',
    templateUrl: './byEmployee.html'
})
export class CheckInTransactionByEmployeeComponent extends CheckInTransactionCommonController implements OnInit, OnDestroy, AfterViewInit{

    priorityList: number[];
    assetStatusList: GtStatus[];
    assetStatusCodeList: string[];
    assetCriticalityFindFormComponent = new LazyLoadedChildHelper<AssetCriticalityFindFormComponent>();
    stockRoomFindFormComponent = new LazyLoadedChildHelper<StockRoomFindFormComponent>();

    @ViewChild(AssetCriticalityFindFormComponent) set assetCriticalityFindFormInit(element: AssetCriticalityFindFormComponent) {
        this.assetCriticalityFindFormComponent.componentSetter(element);
    }

    @ViewChild(StockRoomFindFormComponent) set stockRoomFindFormInit(element: StockRoomFindFormComponent) {
        this.stockRoomFindFormComponent.componentSetter(element);
    }

    @ViewChild(TipTreeListComponent) treeListComponent: TipTreeListComponent;
    constructor(public checkInTransactionService: CheckInTransactionService, public checkInTransactionbyEmployeeService: CheckInTransactionByEmployeeService,
        public domain: CheckInTransactionDomain, public tipSharedService: TipSharedService) {
        super("ByEmployee", checkInTransactionService, domain, tipSharedService);
    }
    ngOnInit(): void {
        super.onInit();
        this.domain.treeListContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_IN_BY_EMPLOYEE_TREE_LIST_CONTAINER;
        this.domain.originalTreeListData = [];
        this.domain.parentIdExpr = 'testStationNum';
        this.domain.selectedRows = [];
        this.domain.treeNodesByToolNum = new Map<string, GtType>();
        this.domain.statusList = [ 'OE' ];
        this.domain.childList = new Map<string, any[]>();
        this.domain.visited = new Map<string, boolean>();
        this.domain.header = {};
        this.domain.header = {
            ...this.domain.currentUserData
        };
        this.domain.requestingEmployee = { ...this.domain.currentUserData };
        this.domain.currentSelectedRecord = {};
        this.domain.currentCustomerFindFormField = '';
        this.domain.screenName = "ByEmployee";
        this.domain.parentIdExpr = 'testStationNum';
        this.priorityList = [ 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 ];
        this.assetStatusList = [];
        this.domain.currentName = "byEmployee";
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.domain.treeListComponent = this.treeListComponent;
        this.loadTreeList();
        this.loadAssetStatus();
    }

    loadAssetStatus(): void {
        let params: GetAssetStatusListRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        this.checkInTransactionbyEmployeeService.getAssetStatusList(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.assetStatusList = data.statusList ? data.statusList : [];
                this.assetStatusCodeList = this.assetStatusList.map(row => row.gtStatusCode).sort();
            }
        });
    }

    loadTreeList(): void {
        this.convertStringToDateForListData([ "outDate", "dueDate", "calDueDate" ]);
        this.generateTree();
        this.domain.treeListConfig = this.getTreeListConfig(this.checkInTransactionbyEmployeeService.getTreeListColumns(this.vari[0]));
    }

    saveChanges(): void {
        let treeList: dxTreeList = this.domain.treeListComponent.getTreeListInstance();
        let gridRow: any /* TODO: type check */ = treeList.getNodeByKey(this.domain.currentSelectedKey).data; // TODO: type check

        gridRow.calDueDate = this.domain.currentSelectedRecord.calDueDate;
        gridRow.location = this.domain.currentSelectedRecord.location;

        gridRow.gtStatusCode = this.domain.currentSelectedRecord.gtStatusCode;
        gridRow.assetCriticalityCode = this.domain.currentSelectedRecord.assetCriticalityCode;
        gridRow.toolCriticalityCode = this.domain.currentSelectedRecord.toolCriticalityCode;
        gridRow.priority = this.domain.currentSelectedRecord.priority;
        gridRow.maintenanceDetailsUpdated = true;

        treeList.refresh();
        super.cancelChanges();
    }

    // openFactoryFindForm() {
    //     openFactoryFindForm(this);
    // }

    openAssetCriticalityFind(): void {
        showModal('assetCriticalityFindFormQuery');
        this.assetCriticalityFindFormComponent.loadComponent().then(component => {
            component.showFindForm(false);
        })

    }

    assetCriticalityFindFormGridClickOK(data): void {
        if (data.length > 0) {
            this.domain.currentSelectedRecord.toolCriticalityCode = data[0].toolCriticalityCode;
            this.domain.currentSelectedRecord.assetCriticalityCode = data[0].toolCriticalityCode;
            this.valueChanged();
            hideModal('assetCriticalityFindFormQuery');
        }
    }

    /* factoryFindFormGridClickOK(data: FactoryFindFormEvent): void { // NOTE: factory find form is not used in code. commented by raihan
        this.domain.currentSelectedRecord.assetCriticalityCode = data[0].factoryCode;
        this.domain.currentSelectedRecord.factoryDesc = data[0].factoryDesc;
        this.valueChanged();
        hideModal('factoryQuery');
    } */

    // factoryFindFormClickCancel() {
    //     this.hideModal('factoryQuery');
    // }

    openStockRoomLocFindForm(): void {
        showModal('stockRoomFamilyQuery');
        this.stockRoomFindFormComponent.loadComponent().then(component => {
            component.showFindForm(false);
        })
    }
    stockRoomLocFindFormGridClickOK(data: StockRoomLocFindFormEvent): void {
        this.domain.currentSelectedRecord.location = data[0].location;
        this.valueChanged();
        hideModal('stockRoomFamilyQuery');
    }
}

