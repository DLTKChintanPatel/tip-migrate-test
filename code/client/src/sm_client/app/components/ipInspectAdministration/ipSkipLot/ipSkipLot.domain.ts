import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
// TODO: Fix hlog import - import $log from "hlog";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { IpSkipLot } from "src/sm_client/app/common/dataservice/domain/ipSkipLot.model";
import { Injectable } from "@angular/core";
import { IpSkipLotListRequestDTO } from "src/sm_client/app/common/dataservice/dto/ipSkipLotListRequestDTO.model";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type IpSkipLotDomainEventTypes =
    'UPDATE_LANG'
    | 'RECORD_CHANGED'
    | 'CREATE_DATA'
    | 'CANCEL_CHANGES'
    | 'SAVE_DATA';

const AP: WeakMap<any, any> = new WeakMap();

@Injectable({
    providedIn: 'root',
})
export class IpSkipLotDomain extends EventQueueService<IpSkipLotDomainEventTypes, any> implements DomainInterface {

    isScreenReadOnly: boolean;
    ipGlobalSetup: any;
    newRecord: boolean;
    recordEdited: boolean;
    gridVisibleItems: IpSkipLot[];
    currentRecordIndex: number;
    currentSelectedRecord: IpSkipLot;
    originalGridData: IpSkipLot[];
    currentAuditTrailRecordIndex: number;
    currentSelectedAuditTrailRecord: any;
    active: boolean;
    queryData: IpSkipLotListRequestDTO;
    userData: IpSkipLotListRequestDTO;
    firstLoad: boolean;
    ipSkipLotGridComponent: GridComponent;
    businessUnit: string;
    ipSkipLotTypeGridState: any;
    auditTrailGridState: any;

    constructor() {
        super();
        this.clear();
    }

    getOriginalGridData() {
        return this.originalGridData;
    }

    getCurrentGridResults() {
        return this.gridVisibleItems;
    }

    setCurrentGridResults(gridVisibleItems: IpSkipLot[]) {
        this.gridVisibleItems = gridVisibleItems;
    }

    getCurrentSelectedRecord(): IpSkipLot {
        return this.currentSelectedRecord;
    }

    setCurrentSelectedRecord(currentSelectedRecord: IpSkipLot) {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    getCurrentRecordIndex(): number {
        return this.currentRecordIndex;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setIpSkipLotTypeGridState(ipSkipLotTypeGridState: any) {
        this.ipSkipLotTypeGridState = ipSkipLotTypeGridState;
    }

    getIpSkipLotTypeGridState() {
        return this.ipSkipLotTypeGridState;
    }

    setAuditTrailGridState(auditTrailGridState: any) {
        this.auditTrailGridState = auditTrailGridState;
    }

    getAuditTrailGridState() {
        return this.auditTrailGridState;
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit;
    }

    shouldClear(userData: any): boolean {
        return !userData || !this.businessUnit || this.businessUnit !== userData.businessUnit;
    }

    clear() {
        AP.set(this, {});
        this.queryData = {};
        this.userData = {};
        this.isScreenReadOnly = false;
        this.recordEdited = false;
        this.gridVisibleItems = [];
        this.originalGridData = [];
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = null;
        this.active = true;
        this.newRecord = false;
        this.ipGlobalSetup = {};
        this.firstLoad = true;
    }

    resetAuditTrail() {
        this.currentAuditTrailRecordIndex = -1;
        this.currentSelectedAuditTrailRecord = null;
    }

    createRecord() {
        this.newRecord = true;
        this.recordEdited = true;
    }

    recordIsEdited() {
        this.recordEdited = true;
    }

    saveCancel() {
        this.newRecord = false;
        this.recordEdited = false;
    }

    dumpToLog() {
        // TODO: Fix hlog usage - $log.info('ipSkipLotDomain ', AP.get(this));
    }
}