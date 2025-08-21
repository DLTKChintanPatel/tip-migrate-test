// LINT_TAG EB7A5908ED0383C5A525416392C41B276891A3C17F3DD4B9AC2C0F2E93C141E9
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Injectable } from "@angular/core";
import { GtPwadmin } from "src/sm_client/app/common/dataservice/domain/gtPwadmin.model";
import { GtType } from "src/sm_client/app/common/dataservice/domain/gtType.model";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { TipTreeListComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component';
import { GtMaster } from 'src/sm_client/app/common/dataservice/domain/gtMaster.model';
import { GtTransactionOutToSupResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtTransactionOutToSupResponseDTO.model';
import { GtTransactionOutToCustResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtTransactionOutToCustResponseDTO.model';
import { GtTransactionOutByEmployeeResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtTransactionOutByEmployeeResponseDTO.model';
import { GtTransactionOutToTransResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtTransactionOutToTransResponseDTO.model';
import { CheckOutByEmpScreenInfoObj } from 'src/sm_client/app/common/dataservice/dto/checkOutByEmpScreenInfoObj.model';
import { CheckOutToSupScreenInfoObj } from 'src/sm_client/app/common/dataservice/dto/checkOutToSupScreenInfoObj.model';
import { CheckOutToCustScreenInfoObj } from 'src/sm_client/app/common/dataservice/dto/checkOutToCustScreenInfoObj.model';
import { CheckOutToTransScreenInfoObj } from 'src/sm_client/app/common/dataservice/dto/checkOutToTransScreenInfoObj.model';
import { GtStatus } from 'src/sm_client/app/common/dataservice/domain/gtStatus.model';
import { FindFormLoginIdDTO } from 'src/sm_client/app/common/dataservice/dto/findFormLoginIdDTO.model';
import { GtTransUseInfoObj } from 'src/sm_client/app/common/dataservice/domain/gtTransUseInfoObj.model';
import { TipTreeListHelper } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list-helper';
import { DomainInterface } from "../../../../../interfaces/domain.interface";
const AP = new WeakMap();

export type CheckOutTransactionDomainEventTypes =
    'UPDATE_LANG' |
    'GT_TRANSACTION_DATA_FETCHED' |
    'GT_CANCEL_TRANSACTION_CHECK_OUT' |
    'GT_SCREEN_RESET' |
    'GT_TRANSACTION_PRINT_LABELS' |
    'SET_WARNING_MESS'
;

type modifiedEmployeeInfoProperties = 'priority';
export interface OutByEmployeeInfoInterface extends CheckOutByEmpScreenInfoObj, Omit<GtMaster, modifiedEmployeeInfoProperties> {
    priority?: string;
}

export type GtTransactionOutResponseDTOType = 
    GtTransactionOutToSupResponseDTO |
    GtTransactionOutToCustResponseDTO |
    GtTransactionOutByEmployeeResponseDTO |
    GtTransactionOutToTransResponseDTO
;

export interface GtTransactionOutResponseDTO extends
    GtTransactionOutToSupResponseDTO,
    GtTransactionOutToCustResponseDTO,
    GtTransactionOutByEmployeeResponseDTO,
    GtTransactionOutToTransResponseDTO {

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
    originalTreeListData: GtTransUseInfoObj[];
    selectedRows: GtTransUseInfoObj[];
    header: FindFormLoginIdDTO;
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
    visited: Map<string, boolean>;
    treeNodesByToolNum: Map<string, GtTransUseInfoObj>;
    childList: Map<string, GtTransUseInfoObj[]>;
    outByEmployeeInfo: OutByEmployeeInfoInterface;
    outToSupplierInfo: CheckOutToSupScreenInfoObj;
    outToCustomerInfo: CheckOutToCustScreenInfoObj;
    outToTransferInfo: CheckOutToTransScreenInfoObj;
    statusObjList: GtStatus[];
    employeeCheckedOutTempList: GtMaster[];
    checkOutCanceled: boolean;
    treeHelper: TipTreeListHelper;
    treeListGenericName : GRID_CONTAINERS_GENERIC_NAMES;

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

    clearBaseProperties() {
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
        this.treeListContainer = GRID_CONTAINERS_GENERIC_NAMES.OPPORTUNITY_COUNT_LIST_GENERIC_NAME;
        this.employeeCheckedOutList = [];
        this.clearCommentEditableFlags();
        this.toolListForLabelPrinting = [];
        this.supplierName = null;
        this.dateOfExpectedReturn = null;
    }

    clearCommentEditableFlags(): void {
        this.byEmpCommentEditable = false;
        this.bySuppCommentEditable = false;
        this.byCustCommentEditable = false;
        this.byTransCommentEditable = false;
    }

    clear () {
        AP.set(this, {});
        this.treeListContainer = GRID_CONTAINERS_GENERIC_NAMES.OPPORTUNITY_COUNT_LIST_GENERIC_NAME;
        this.supplierName = null;
        this.transactionDate = null;
        this.statusObjList = [];
        this.clearTab();
        this.clearCheckedOutData();
        this.clearRequestingEmployeeData();
        this.clearRequestingEmployeeFlags();
        this.clearTreeListData();
        this.clearTreeListFlags();
        this.clearCommentEditableFlags();
    }

    clearCheckedOutData(): void {
        this.employeeCheckedOutTempList = [];
        this.employeeCheckedOutList = [];
        this.toolListForLabelPrinting = [];
    }

    clearRequestingEmployeeFlags(): void {
        this.stateChanging = false;
        this.invalidPassword = true;
    }

    clearRequestingEmployeeData(): void {
        this.preventDefaultGridData = [];
        this.gtSetup = {};
        this.gtPwAdmin = {};
        this.requestingEmployee = {};
        this.invalidHeader = true;
        this.currentUserData = {};
        this.header = {};
    }

    clearTreeListFlags(): void {
        this.recordEdited = false;
        this.selectAll = false;
        this.checkOutCanceled = false;
    }

    clearTreeListData(): void {
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.transactionTreeData = [];
        this.originalTreeListData = [];
        this.selectedRows = [];
        this.visited = new Map<string, boolean>();
        this.treeNodesByToolNum = new Map<string, GtTransUseInfoObj>();
        this.childList = new Map<string, GtTransUseInfoObj[]>();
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
        // TODO: Fix hlog usage - $log.info( 'checkInTransactionDomain ', AP.get( this ) );
    }
}
