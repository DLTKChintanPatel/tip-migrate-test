'use strict';
import { CheckInTransactionService } from '../checkInTransaction.service';
import { CheckInTransactionByEmployeeService } from './byEmployee.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { CheckInTransactionCommonController } from '../checkInTransactionCommon.controller';
import { CheckInTransactionDomain, GridRecordInterface } from '../checkInTransaction.domain';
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
import { TipTreeListComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component';
import { GtToolCriticalityRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtToolCriticalityRequestDTO.model';
import { TipTreeListHelper } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list-helper';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FeatureFlagService } from "src/sm_client/app/common/featureFlag/featureFlag.service";
import { FeatureFlagKeys } from "src/sm_client/app/common/featureFlag/feature-flag-keys";

@Component({
    selector: 'check-in-transaction-by-employee',
    templateUrl: './byEmployee.html',
    standalone: true,
    imports: [
    TipTreeListComponent,
    TipDateFieldModule,
    FormsModule,
    CommonModule,
    AssetCriticalityFindFormComponent,
    StockRoomFindFormComponent,
    TipAttributeDirectivesModule
  ],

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
        public domain: CheckInTransactionDomain, public tipSharedService: TipSharedService, router: Router,
        private featureFlagService: FeatureFlagService) {
        super("ByEmployee", checkInTransactionService, domain, tipSharedService, router);
    }
    ngOnInit(): void {
        super.onInit();
        this.domain.treeListContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_IN_BY_EMPLOYEE_TREE_LIST_CONTAINER;
        this.domain.treeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.GT_IN_BY_EMPLOYEE_TREE_LIST_GENERIC_NAME;
        this.domain.originalTreeListData = [];
        this.domain.parentIdExpr = 'testStationNum';
        this.domain.selectedRows = [];
        this.domain.treeNodesByToolNum = new Map<string, GridRecordInterface>();
        this.domain.statusList = [ 'OE' ];
        this.domain.childList = new Map<string, GridRecordInterface[]>();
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
        this.assetStatusCodeList = [];
        this.domain.currentName = "byEmployee";
        this.domain.defaultPriority = 0;
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.domain.treeHelper = new TipTreeListHelper(this.angularDataService, this.domain.treeListContainer, this.domain.treeListGenericName, this.treeListComponent.getTreeListInstance());
        this.domain.treeListComponent = this.treeListComponent;
        this.loadTreeList();
        this.loadAssetStatus();
        this.getDefaultCriticalityAndPriority();
    }

    getDefaultCriticalityAndPriority() {
        let params: GtToolCriticalityRequestDTO = {
            "status":       "A",
            "businessUnit": this.userData.businessUnit,
            "isDefault":    "T"
        }
        this.checkInTransactionbyEmployeeService.listAssetCriticalityCode(params).subscribe( data => {
            console.log( 'assetCriticalitCode:', data );
            if (data && data.message) {
                this.showWarningMessage(data.message);
            } else {
                if (data  && data.toolCriticalities && data.toolCriticalities.length > 0) {
                    this.domain.defaultCriticalityCode = data.toolCriticalities[0].toolCriticalityCode;
                    this.domain.defaultPriority = data.toolCriticalities[0].priority;
                } else {
                    this.domain.defaultCriticalityCode = null;
                    this.domain.defaultPriority = 0;
                }
            }
        });
    }

    getPriority() {
        if (this.domain.currentSelectedRecord.toolCriticalityCode.length > 0) {
            let params: GtToolCriticalityRequestDTO = {
                "status":              "A",
                "businessUnit":        this.userData.businessUnit,
                "toolCriticalityCode": this.domain.currentSelectedRecord.toolCriticalityCode
            }
            this.checkInTransactionbyEmployeeService.listAssetCriticalityCode(params).subscribe( data => {
                console.log( 'assetCriticalitCode:', data );
                if (data && data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    if (data  && data.toolCriticalities && data.toolCriticalities.length > 0) {
                        this.domain.currentSelectedRecord.priority = data.toolCriticalities[0].priority;
                    }
                }
            });
        } else {
            this.domain.currentSelectedRecord.priority = 0;
        }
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
                let notAllowedStatuses = ['IC', 'IS', 'OC', 'OE', 'OS', 'TI', 'TO'];
                this.assetStatusList.forEach(row => {
                    if (notAllowedStatuses.indexOf(row.gtStatusCode) == -1) {
                        this.assetStatusCodeList.push(row.gtStatusCode);
                    }
                });
            }
        });
    }

    loadTreeList(): void {
        this.convertStringToDateForListData([ "outDate", "dueDate", "calDueDate" ]);
        this.generateTree();
        this.domain.treeListConfig = this.getTreeListConfig(this.checkInTransactionbyEmployeeService.getTreeListColumns(this.lang()));
    }

    saveChanges(): void {
        let treeList: dxTreeList = this.domain.treeListComponent.getTreeListInstance();
        let gridRow: any = treeList.getNodeByKey(this.domain.currentSelectedKey).data;

        gridRow.calDueDate = this.domain.currentSelectedRecord.calDueDate;
        gridRow.gtStatusCode = this.domain.currentSelectedRecord.gtStatusCode;
        gridRow.assetCriticalityCode = this.domain.currentSelectedRecord.assetCriticalityCode;
        gridRow.toolCriticalityCode = this.domain.currentSelectedRecord.toolCriticalityCode;
        gridRow.priority = this.domain.currentSelectedRecord.priority;
        gridRow.maintenanceDetailsUpdated = true;
        this.domain.selectedRows.forEach(row => {
            // Bug 2640113: flag ON => apply the chosen Asset Status to every selected asset, not just the
            // current (last-selected) row. With a multi-select check-in the item-specific panel reflects only
            // the last selected row, so previously only that asset received the new status; the others kept
            // their checked-out 'OE' status, which the backend maps to 'IE' on check-in. Mirrors how location
            // is already bulk-applied to all selected rows below. Flag OFF => original behavior (not applied).
            if (this.featureFlagService.isEnabled(FeatureFlagKeys.GT_2640113)) {
                row.gtStatusCode = this.domain.currentSelectedRecord.gtStatusCode;
            }
            row.location = this.domain.currentSelectedRecord.location;
            row.inLocation = this.domain.currentSelectedRecord.location;
            this.loadStockRoomLocation(row);
        });

        super.cancelChanges();
    }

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
            this.domain.currentSelectedRecord.priority = data[0].priority;
            this.valueChanged();
            hideModal('assetCriticalityFindFormQuery');
        }
    }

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

