import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { OperationFindFormComponent } from "../../common/findFormAngular/operationFindForm/operationFindForm.component";
import { PartGroupFindFormComponent } from "../../common/findFormAngular/partGroupFindForm/partGroupFindForm.component";
import { PartNumberFindFormComponent } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import $log from 'hlog';
import DataSource from 'devextreme/data/data_source';
import { GridComponent } from "../../tipBasicComponents/grid/grid.component";
import { IpSkipLot } from "src/sm_client/app/common/dataservice/domain/ipSkipLot.model";
import { Injectable } from "@angular/core";


export type IpSkipLotDomainEventTypes = 
    'UPDATE_LANG'
    | 'RECORD_CHANGED'
    | 'CREATE_DATA'
    | 'CANCEL_CHANGES'
    | 'SAVE_DATA'
    | 'VALIDATE_SAVE_DATA';

const AP: WeakMap<any, any> = new WeakMap();
interface QueryData {
    partNumber?: string;
    operationCode?: string;
    partGroup?: string;
    partRevision?: string;
    currentSkipped?: any;
    qualLotsCompl?: any;
    lastSkipDate?: any;
    lastIspection?: any;
    lotsSkipped?: any;
    qualLotsReq?: any;
    overrideDays?: any;
}

@Injectable({
    providedIn: 'root',
})
export class IpSkipLotDomain extends EventQueueService<IpSkipLotDomainEventTypes, any> implements DomainInterface {

    isScreenReadOnly: boolean;
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    operationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    partGroupFindForm = new LazyLoadedChildHelper<PartGroupFindFormComponent>();
	ipGlobalSetup: any;
    newRecord: boolean;
    recordEdited: boolean;
    gridVisibleItems: any[];
    currentRecordIndex: number;
    currentSelectedRecord: IpSkipLot;
    originalGridData: IpSkipLot[];
    currentGridResults: IpSkipLot[];
    mapSource: DataSource<any, any>;
    active: boolean;
    queryData: QueryData;
    firstLoad: boolean;
    dataGrid: GridComponent;
    businessUnit: string;
    ipSkipLotTypeGridState: any;

    constructor() {
        super();
        this.clear();
        this.isScreenReadOnly = false;
        this.recordEdited = false;
        this.gridVisibleItems = [];
        this.originalGridData = [];
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = null;
        this.queryData = {};
        this.active = true;
        this.newRecord = false;
        this.ipGlobalSetup = {};
        this.firstLoad = true;
    }

    getOriginalGridData() {
        return this.originalGridData;
    }

    getCurrentGridResults() {
        return this.currentGridResults;
    }

    setCurrentGridResults(currentGridResults: IpSkipLot[]) {
        this.currentGridResults = currentGridResults;
    }

    getCurrentSelectedRecord() {
        return this.currentSelectedRecord;
    }

    setCurrentSelectedRecord(currentSelectedRecord: IpSkipLot) {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    getCurrentRecordIndex() {
        return this.currentRecordIndex;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setIpSkipLotTypeGridState(ipSkipLotTypeGridState: any) {
        this.ipSkipLotTypeGridState = ipSkipLotTypeGridState
    }

    getIpSkipLotTypeGridState() {
        return this.ipSkipLotTypeGridState;
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !userData || !this.businessUnit || this.businessUnit !== userData.businessUnit;
    }

    clear () {
        AP.set( this, {} );
        this.queryData = {};
    }

    createMapSource() {
        this.mapSource = new DataSource({
            "store":    this.originalGridData.slice(),
            "paginate": false
        });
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

    dumpToLog () {
        $log.info( 'ipSkipLotDomain ', AP.get( this ) );
    }
}