'use strict';
import { Injectable } from '@angular/core';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { GtMaster } from 'src/sm_client/app/common/dataservice/domain/gtMaster.model';
import { GtPreventMaintenance } from 'src/sm_client/app/common/dataservice/domain/gtPreventMaintenance.model';
import { GtPwadmin } from 'src/sm_client/app/common/dataservice/domain/gtPwadmin.model';
import { GtTransUseInfoObj } from 'src/sm_client/app/common/dataservice/domain/gtTransUseInfoObj.model';
import { GtType } from 'src/sm_client/app/common/dataservice/domain/gtType.model';
import { FindFormLoginIdDTO } from 'src/sm_client/app/common/dataservice/dto/findFormLoginIdDTO.model';
import { GetTransactionInByEmployeeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getTransactionInByEmployeeListRequestDTO.model';
import { GetTransactionInByEmployeeListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/getTransactionInByEmployeeListResponseDTO.model';
import { GetTransactionInFromCustomerListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getTransactionInFromCustomerListRequestDTO.model';
import { GetTransactionInFromCustomerListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/getTransactionInFromCustomerListResponseDTO.model';
import { GetTransactionInFromSupplierListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getTransactionInFromSupplierListRequestDTO.model';
import { GetTransactionInFromSupplierListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/getTransactionInFromSupplierListResponseDTO.model';
import { GetTransactionInFromTransferListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getTransactionInFromTransferListRequestDTO.model';
import { GetTransactionInFromTransferListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/getTransactionInFromTransferListResponseDTO.model';
import { GtAssetToStockRoomSaveUpdateDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtAssetToStockRoomSaveUpdateDeleteRequestDTO.model';
import { GtLocationResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtLocationResponseDTO.model';
import { GtLocationResponseListDTO } from 'src/sm_client/app/common/dataservice/dto/gtLocationResponseListDTO.model';
import { GtTransactionInByEmployeeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtTransactionInByEmployeeRequestDTO.model';
import { GtTransactionInByEmployeeResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtTransactionInByEmployeeResponseDTO.model';
import { GtTransactionInFromCustomerDTO } from 'src/sm_client/app/common/dataservice/dto/gtTransactionInFromCustomerDTO.model';
import { GtTransactionInFromSupplierDTO } from 'src/sm_client/app/common/dataservice/dto/gtTransactionInFromSupplierDTO.model';
import { GtTransactionInFromTransferDTO } from 'src/sm_client/app/common/dataservice/dto/gtTransactionInFromTransferDTO.model';
import { SaveGtTransactionInByEmployeeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveGtTransactionInByEmployeeRequestDTO.model';
import { SaveGtTransactionInFromCustomerRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveGtTransactionInFromCustomerRequestDTO.model';
import { SaveGtTransactionInFromCustomerResponseDTO } from 'src/sm_client/app/common/dataservice/dto/saveGtTransactionInFromCustomerResponseDTO.model';
import { SaveGtTransactionInFromSupplierRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveGtTransactionInFromSupplierRequestDTO.model';
import { SaveGtTransactionInFromSupplierResponseDTO } from 'src/sm_client/app/common/dataservice/dto/saveGtTransactionInFromSupplierResponseDTO.model';
import { SaveGtTransactionInTransferInResponseDTO } from 'src/sm_client/app/common/dataservice/dto/saveGtTransactionInTransferInResponseDTO.model';
import { SaveGtTransactionInTransferInRequestDTO } from 'src/sm_client/app/common/dataservice/service/saveGtTransactionInTransferInRequestDTO.model';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { TipTreeListHelper } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list-helper';
import { TipTreeListComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component';
import { TipTreeListConfig } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.types';
import { DomainInterface } from "../../../../../interfaces/domain.interface";

const AP = new WeakMap();

export type CheckInTransactionDomainEventTypes = 
    'UPDATE_LANG' |
    'GT_TRANSACTION_DATA_FETCHED' |
    'GT_CANCEL_TRANSACTION_CHECK_IN' |
    'CLEAR_IN_FROM_SUPPLIER_ITEM_SPECIFIC_DATA' |
    'SHOW_MAINTENANCE_DETAIL' |
    'CLEAR_GRID_SELECTIONS'
    ;

export type ListRequestDTO = 
    GetTransactionInFromCustomerListRequestDTO |
    GetTransactionInFromSupplierListRequestDTO |
    GetTransactionInFromTransferListRequestDTO |
    GetTransactionInByEmployeeListRequestDTO;

export type ListResponseDTO = 
    GetTransactionInFromSupplierListResponseDTO |
    GetTransactionInFromTransferListResponseDTO |
    GetTransactionInByEmployeeListResponseDTO |
    GetTransactionInFromCustomerListResponseDTO;

export type TransactionListDTO = 
    GtTransactionInFromSupplierDTO[] |
    GtTransactionInFromTransferDTO[] |
    GtTransactionInByEmployeeRequestDTO[] |
    GtTransactionInFromCustomerDTO[]
;

export type TransactionListDTOExt = 
    TransactionListDTO & {
    gtLocationList?: GtLocationResponseDTO[]
};

export type newtype = 
    GtTransactionInFromSupplierDTO &
    GtTransactionInFromTransferDTO &
    GtTransactionInByEmployeeRequestDTO &
    GtTransactionInFromCustomerDTO &
    GtType
;

type modifiedProperties = "parentIdExpr"
export interface SelectedRowsInterface extends
    GtTransactionInFromSupplierDTO, GtTransactionInFromTransferDTO,
    GtTransactionInByEmployeeRequestDTO, GtTransactionInFromCustomerDTO,
    Omit<GtTransUseInfoObj, modifiedProperties>, GtType {
        parentIdExpr?: string;
};

export interface newinterface extends newtype, Omit<GtTransUseInfoObj, modifiedProperties> {
    parentIdExpr?: string;
}

export type TransactionInRequestDTO = 
    SaveGtTransactionInFromSupplierRequestDTO |
    SaveGtTransactionInTransferInRequestDTO |
    SaveGtTransactionInByEmployeeRequestDTO |
    SaveGtTransactionInFromCustomerRequestDTO
;

export type TransactionInResponseDTO = 
    SaveGtTransactionInFromSupplierResponseDTO |
    SaveGtTransactionInTransferInResponseDTO |
    GtTransactionInByEmployeeResponseDTO |
    SaveGtTransactionInFromCustomerResponseDTO
;

export type FailsAndAdvisoryList = 
{
    failsList?: Map<String, Map<String, String>>,
    advisoryList?: Map<String, Map<String, String>>,
};

export type GtAssetToStockRoomSaveUpdateDeleteRequestDTOExt = 
    GtAssetToStockRoomSaveUpdateDeleteRequestDTO & {
        locations?: GtLocationResponseDTO[]
};

export interface FieldLabels 
{
    location: string,
    calDueDate: string,
    certificateNum: string,
    customerNumber: string,
    owningContract: string,
}

export interface MapObject 
{
    [index: string]: Map<string, string>,
};

export interface ArrayObject 
{
    [index: string]: Array<string>,
};

export type cureenttype = 
    newinterface &
    GtMaster &
    GtLocationResponseListDTO
;

export interface finalInterface extends cureenttype {
    inDateCompleted?: Date,
};

export interface CurrentSelectedRecordType extends GtType, GtMaster, GtLocationResponseListDTO {
    inDateCompleted?: Date,
    // Transient (not persisted): set when the user types the due date, blocks auto-recalc (Bug 2255699/2192907).
    calDueDateManuallyEdited?: boolean,
};

export interface GridRecordInterface extends SelectedRowsInterface, CurrentSelectedRecordType {};

@Injectable({
    providedIn: 'root'
})
export class CheckInTransactionDomain extends EventQueueService<CheckInTransactionDomainEventTypes, any> implements DomainInterface {
    screenName: string;
    statusList: string[];
    recordEdited: boolean;
    originalGridData: GtType[];
    currentRecordIndex: number;
    currentSelectedRecord: GridRecordInterface;
    preventDefaultGridData: GtPreventMaintenance[];
    gtSetup: GtType;
    gtPwAdmin: GtPwadmin;
    requestingEmployee: FindFormLoginIdDTO;
    invalidHeader: boolean;
    currentUserData: FindFormLoginIdDTO;
    transactionTreeData: GridRecordInterface[];
    originalTreeListData: GridRecordInterface[];
    selectedRows: GridRecordInterface[];
    header: FindFormLoginIdDTO;
    treeListContainer: GRID_CONTAINERS_GENERIC_NAMES;
    businessUnit: string;
    stateChanging: boolean;
    invalidPassword: boolean;
    gtLocationList: GtLocationResponseDTO[];
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    commentsOutMemoText: string;
    commentsInMemoText: string;
    treeListComponent: TipTreeListComponent;
    selectAll: boolean
    treeNodesByToolNum: Map<string, GridRecordInterface>;
    childList: Map<string, GridRecordInterface[]>;
    parentIdExpr: string;
    treeListConfig: TipTreeListConfig<GridRecordInterface>;
    visited: Map<string, boolean>;
    currentSelectedKey: string;
    currentCustomerFindFormField: string;
    currentName: string;
    defaultCriticalityCode: string;
    defaultPriority: number;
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
        this.gtLocationList = [];
        this.allAttachmentBarComponents = [];
        this.selectAll = false;
        this.treeNodesByToolNum = new Map<string, GridRecordInterface>();
        this.childList = new Map<string, GridRecordInterface[]>();
        this.parentIdExpr = "";
        this.visited = new Map<string, boolean>();
        this.currentSelectedKey = null;
        this.currentCustomerFindFormField = "";
        this.currentName = "";
    }

    clearTab() {
        this.recordEdited = false;
        this.originalGridData = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.invalidHeader = true;
    }

    dumpToLog () {
        // TODO: Fix hlog usage - $log.info( 'checkInTransactionDomain ', AP.get( this ) );
    }
}
