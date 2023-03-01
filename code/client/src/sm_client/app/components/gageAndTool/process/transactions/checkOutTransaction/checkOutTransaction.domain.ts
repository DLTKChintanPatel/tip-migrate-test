// LINT_TAG EB7A5908ED0383C5A525416392C41B276891A3C17F3DD4B9AC2C0F2E93C141E9
'use strict';
import $log from 'hlog';
import { Injectable } from "@angular/core";
import { GtPwadmin } from "src/sm_client/app/common/dataservice/domain/gtPwadmin.model";
import { GtType } from "src/sm_client/app/common/dataservice/domain/gtType.model";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { GtTransUseInfoObj } from 'src/sm_client/app/common/dataservice/domain/gtTransUseInfoObj.model';
import { TipTreeListComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component';

const AP = new WeakMap();

export type CheckOutTransactionDomainEventTypes =
    'UPDATE_LANG' |
    'GT_TRANSACTION_DATA_FETCHED' |
    'GT_CANCEL_TRANSACTION_CHECK_OUT' |
    'DATE_OF_EXPECTED_RETURN'
;

type modifiedProperties = 'parentIdExpr';
export interface OriginalTreeListDataInterface extends Omit<GtTransUseInfoObj, modifiedProperties> {
    parentIdExpr: string;
}

@Injectable({
    providedIn: 'root',
})
export class CheckOutTransactionDomain extends EventQueueService<CheckOutTransactionDomainEventTypes, any> implements DomainInterface {
    screenName: string;
    statusList: string[];
    recordEdited: boolean;
    originalGridData: any[];
    currentRecordIndex: number;
    currentSelectedRecord: any;
    preventDefaultGridData: any[];
    gtSetup: GtType;
    gtPwAdmin: GtPwadmin;
    requestingEmployee: any;
    invalidHeader: boolean;
    currentUserData: any;
    transactionTreeData: any;
    originalTreeListData: OriginalTreeListDataInterface[];
    selectedRows: any[];
    header: any;
    treeListContainer: GRID_CONTAINERS_GENERIC_NAMES;
    employeeCheckedOutList: any[];
    byEmpCommentEditable: boolean;
    bySuppCommentEditable: boolean;
    byCustCommentEditable: boolean;
    byTransCommentEditable: boolean;
    toolListForLabelPrinting: string[];
    supplierName: string;
    dateOfExpectedReturn: Date;
    businessUnit: string;
    stateChanging: boolean;
    invalidPassword: boolean;
    transactionDate: Date;
    selectAll: boolean;
    treeListComponent: TipTreeListComponent;

    constructor() {
        super();
        this.screenName = "";
        this.statusList = [];
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit;
    }

    shouldClear(userData: any): boolean {
        return !userData || !this.businessUnit || this.businessUnit !== userData.businessUnit;
    }

    clear () {
        AP.set(this, {});
        this.recordEdited = false;
        this.originalGridData = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.preventDefaultGridData = [];
        this.gtSetup = {};
        this.gtPwAdmin = {};
        this.requestingEmployee = {};
        this.invalidHeader = true;
        this.currentUserData = {};
        this.transactionTreeData = [];
        this.originalTreeListData = [];
        this.selectedRows = [];
        this.header = {};
        this.treeListContainer = GRID_CONTAINERS_GENERIC_NAMES.OPPORTUNITY_COUNT_LIST_GENERIC_NAME; // TODO: change to correct value
        this.employeeCheckedOutList = [];
        this.byEmpCommentEditable = false;
        this.bySuppCommentEditable = false;
        this.byCustCommentEditable = false;
        this.byTransCommentEditable = false;
        this.toolListForLabelPrinting = [];
        this.supplierName = null;
        this.dateOfExpectedReturn = null;
        this.stateChanging = false;
        this.invalidPassword = true;
        this.transactionDate = new Date();
        this.selectAll = false;
    }

    clearTab() {
        this.recordEdited = false;
        this.originalGridData = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = 0;
        this.invalidHeader = true;
        this.dateOfExpectedReturn = null;
    }

    dumpToLog () {
        $log.info( 'checkInTransactionDomain ', AP.get( this ) );
    }
}
