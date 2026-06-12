'use strict';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CheckInTransactionCommonController } from '../checkInTransactionCommon.controller';
import { CheckInTransactionService } from '../checkInTransaction.service';
import { CheckInTransactionFromSupplierService } from './fromSupplier.service';
import { CheckInTransactionDomain, GridRecordInterface } from '../checkInTransaction.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import dxTreeList from 'devextreme/ui/tree_list';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import * as lodash from 'lodash';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { StockRoomFindFormComponent, StockRoomFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/stockRoomFindForm/stockRoomFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { TipTreeListComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component';
import moment, { DurationInputArg2 } from 'moment';
import { CurrentDateResponseDTO } from 'src/sm_client/app/common/dataservice/dto/currentDateResponseDTO.model';
import { TipTreeListHelper } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list-helper';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'check-in-transaction-from-supplier',
    templateUrl: './fromSupplier.html',
    standalone: true,
    imports: [
    TipTreeListComponent,
    TipDateFieldModule,
    FormsModule,
    CommonModule,
    StockRoomFindFormComponent,
    TipAttributeDirectivesModule
  ],
    
})
export class CheckInTransactionFromSupplierComponent extends CheckInTransactionCommonController implements OnInit, OnDestroy, AfterViewInit {
    messageDialogBoxService: MessageDialogBoxService;
    angularDataService: AngularDataService;
    stockRoomFindFormComponent = new LazyLoadedChildHelper<StockRoomFindFormComponent>();
    @ViewChild(StockRoomFindFormComponent) set stockroomFindFormInit(element: StockRoomFindFormComponent) {
        this.stockRoomFindFormComponent.componentSetter(element);
    }
    
    @ViewChild(TipTreeListComponent) treeListComponent: TipTreeListComponent;
    constructor(public checkInTransactionService: CheckInTransactionService, public checkInTransactionFromSupplierService: CheckInTransactionFromSupplierService, public domain: CheckInTransactionDomain, public tipSharedService: TipSharedService, router: Router) {
        super("FromSupplier", checkInTransactionService, domain, tipSharedService, router);
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.angularDataService = this.tipSharedService.angularDataService;
    }
    ngOnInit(): void {
        super.onInit();
        this.domain.treeListContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_IN_FROM_SUPPLIER_TREE_LIST_CONTAINER;
        this.domain.treeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.GT_IN_FROM_SUPPLIER_TREE_LIST_GENERIC_NAME;
        this.domain.originalTreeListData = [];
        this.domain.parentIdExpr = 'testStationNum';
        this.domain.selectedRows = [];
        this.domain.treeNodesByToolNum = new Map<string, GridRecordInterface>();
        this.domain.childList = new Map<string, GridRecordInterface[]>();
        this.domain.visited = new Map<string, boolean>();
        this.domain.statusList = [ 'OS' ];
        this.domain.header = {
            ...this.domain.currentUserData
        };
        this.domain.requestingEmployee = { ...this.domain.currentUserData };
        this.domain.currentSelectedRecord = {};
        this.domain.currentCustomerFindFormField = '';
        this.domain.screenName = "FromSupplier";
        this.domain.currentName = "fromSupplier";

        this.subscribeToEventQueueService(this.domain, 'CLEAR_GRID_SELECTIONS', () => {
            this.clearAllSelection();
        });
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
        this.convertStringToDateForListData([ "shipperDate", "lastCalDate", "dueDate", "outDate", "supplierAuthDate", "calDueDate", "inDateCompleted" ]);
        this.generateTree();
        this.domain.treeListConfig = this.getTreeListConfig(this.checkInTransactionFromSupplierService.getTreeListColumns(this.lang()));
    }

    saveChanges(): void {
        let treeList: dxTreeList<GridRecordInterface, string> = this.domain.treeListComponent.getTreeListInstance();
        let gridRow: GridRecordInterface = treeList.getNodeByKey(this.domain.currentSelectedKey).data;
        gridRow.certificateNum = this.domain.currentSelectedRecord.certificateNum;
        gridRow.calibrationCost = this.domain.currentSelectedRecord.calibrationCost;
        gridRow.supplierAuthDoc = this.domain.currentSelectedRecord.supplierAuthDoc;
        gridRow.supplierAuthDate = this.domain.currentSelectedRecord.supplierAuthDate;
        gridRow.contractAuthDoc = this.domain.currentSelectedRecord.supplierAuthDoc;
        gridRow.contractAuthDate = this.domain.currentSelectedRecord.supplierAuthDate;
        gridRow.calDueDate = this.domain.currentSelectedRecord.calDueDate;
        gridRow.inDateCompleted = this.domain.currentSelectedRecord.inDateCompleted;
        gridRow.maintenanceDetailsUpdated = true;
        this.domain.selectedRows.forEach(row => {
            row.location = this.domain.currentSelectedRecord.location;
            row.inLocation = this.domain.currentSelectedRecord.location;
            this.loadStockRoomLocation(row);
        });

        // Bug 2600543: recalc the next cal due unless the user typed it (Bug 2255699/2192907), and only
        // when warranted - field empty (auto-fill) or a completion date entered (calibration recorded).
        const calDueEmpty = isNullOrUndefined(this.domain.currentSelectedRecord.calDueDate);
        const completionEntered = !isNullOrUndefined(this.domain.currentSelectedRecord.inDateCompleted);
        if(!this.domain.currentSelectedRecord.calDueDateManuallyEdited && this.shouldAttemptCalibrationDueDateCalculation()
                && (calDueEmpty || completionEntered)) {
            if(this.domain.gtSetup.calDueConfig && lodash.isEqual(this.domain.gtSetup.calDueConfig, 'T')) {
                this.angularDataService.getCurrentDBTime().subscribe(result => {
                    if (result.message) {
                        this.messageDialogBoxService.show(result.message, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.calculateCalDueDate(gridRow, new Date(result.currentDate));
                    }
                });
            } else if(this.domain.gtSetup.calDueConfig && lodash.isEqual(this.domain.gtSetup.calDueConfig, 'C') && this.domain.currentSelectedRecord.calDueDate) {
                this.calculateCalDueDate(gridRow, this.domain.currentSelectedRecord.calDueDate);
            } else if(this.domain.currentSelectedRecord.inDateCompleted) {
                this.calculateCalDueDate(gridRow, this.domain.currentSelectedRecord.inDateCompleted);
            }
        }
        gridRow.calDueDateManuallyEdited = this.domain.currentSelectedRecord.calDueDateManuallyEdited;

        super.cancelChanges();
    }

    getEndOfMonthIfConfigured(calDueDate: Date): Date {
        if(this.domain.gtSetup.calcCalibFreqEndOfMonth == 'T') {
            return moment(calDueDate).endOf('month').startOf('day').add(1, 'hour').toDate();
        } else {
            return calDueDate;
        }
    }

    shouldAttemptCalibrationDueDateCalculation() {
        return this.domain.currentSelectedRecord && !lodash.isEqual(this.domain.currentSelectedRecord.frequencyType, 'Uses') && this.domain.currentSelectedRecord.frequency && lodash.isEqual(this.domain.currentSelectedRecord.calIntOrExt, 'E');
    }

    openStockRoomLocFindForm(): void {
        showModal('stockRoomFamilyQuery');
        this.stockRoomFindFormComponent.loadComponent().then(component => {
            component.showFindForm(false);
        })
    }

    stockRoomLocFindFormGridClickOK(data: StockRoomFindFormEvent): void {
        this.domain.currentSelectedRecord.location = data[0].stockRoom;
        this.valueChanged();
        hideModal('stockRoomFamilyQuery');
    }

    clearAllSelection(): void {
        this.treeListComponent.getTreeListInstance().clearSelection();
    }

    /** Bug 2255699/2192907: flag a user-typed due date so saveChanges() won't overwrite it. */
    calDueDateManuallyChanged(): void {
        this.domain.currentSelectedRecord.calDueDateManuallyEdited = true;
        this.valueChanged();
    }

    calculateCalDueDate(gridRow: GridRecordInterface, dateParam: Date): void {
        const freq = this.domain.currentSelectedRecord.frequency;
        const freqType = this.domain.currentSelectedRecord.frequencyType as DurationInputArg2;
        const computed = this.getEndOfMonthIfConfigured(moment(dateParam)
            .add(freq, freqType)
            .toDate());
        gridRow.calDueDate = computed;
        this.domain.currentSelectedRecord.calDueDate = gridRow.calDueDate;
    }
}
