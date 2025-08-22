import { Injectable } from "@angular/core";
import { EventQueueService } from "../../appEvent/event.queue.service";
// TODO: Fix hlog import - import $log from "hlog";
import { RiPwadmin } from "src/sm_client/app/common/dataservice/domain/riPwadmin.model";
import { GItemMaster } from "src/sm_client/app/common/dataservice/domain/gItemMaster.model";
import { RiPoLineShipment } from "src/sm_client/app/common/dataservice/domain/riPoLineShipment.model";
import { SiIdentificationResponseDTO } from "src/sm_client/app/common/dataservice/dto/siIdentificationResponseDTO.model";
import * as lodash from 'lodash';
import { RiPoLineItem } from "src/sm_client/app/common/dataservice/domain/riPoLineItem.model";
import { RiSetup } from "src/sm_client/app/common/dataservice/domain/riSetup.model";
import { RiRecord } from "src/sm_client/app/common/dataservice/domain/riRecord.model";
import { RiRecordListDTO } from "src/sm_client/app/common/dataservice/dto/riRecordListDTO.model";
import { DomainInterface } from "../../interfaces/domain.interface";
const AP = new WeakMap();

type eventType = "SI_RECORD_CHANGED" | "CANCEL_CHANGES" | "SAVE_SI_RECORD" | "PREP_QUERYBUILDER"
@Injectable({
    providedIn: 'root'
})
export class SourceInspectionDomain extends EventQueueService<eventType,any> implements DomainInterface {

    siResults: RiRecordListDTO[];
    siAuth:  RiPwadmin;
    vendorDetail: any; // to be remove
    shipmentList: RiPoLineShipment[];
    siPoRecord: RiPoLineItem;
    siPartRecord: GItemMaster;
    riPwadmin: RiPwadmin;
    siConfig: RiSetup;
    siInitData: SiIdentificationResponseDTO;
    siCritData: SiIdentificationResponseDTO;
    siRecord: RiRecord;
    ncType: any;
    currentSiRecordIndex: number;
    ncSerailMasterList: any;
    isNcNonTraceble : boolean;
    isNcLotControlled : boolean;
    isNcSerialized : boolean;
    highestLetter: any;
    currentGridResults: any;
    selectedListRow : any;
    enablePurchaseDetail : boolean;
    createFlag : boolean;
    deleteFlag : boolean;
    saveFlag : boolean;
    cancelFlag : boolean;
    ncData: any;
    screenIsViewOnly: boolean;
    qfQuery: any;
    lastQuery: any;
    currentSelectedRI: any;
    riSetup: any;
    headerData: any;
    businessUnit: string;

    constructor() {
        super();
        AP.set(this, {});
        this.headerData = {};
        this.siResults = [];
        this.siAuth = {};
        this.vendorDetail = {};
        this.shipmentList = [];
        this.siPoRecord = {};
        this.siPartRecord = {};
        this.riPwadmin = {};
        this.siConfig = {};
        this.siInitData = {};
        this.siCritData = {};
        this.siRecord = {};
        this.ncType = {};
        this.currentSiRecordIndex = 0;
        this.ncSerailMasterList = {};
        this.isNcNonTraceble = false;
        this.isNcLotControlled = false;
        this.isNcSerialized = false;
        this.highestLetter = '';
        this.currentGridResults = [];
        this.selectedListRow = {};
        this.siConfig = {};
        this.enablePurchaseDetail = false;
        this.createFlag = false;
        this.deleteFlag = false;
        this.saveFlag = false;
        this.cancelFlag = false;

    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit;
    }
    shouldClear(userData: any): boolean {
         return (userData && this.businessUnit && userData.businessUnit != this.businessUnit);
    }

     /* MUST BE JSON/OBJECT */
     addSiData(siData) {
        AP.set(this, lodash.merge(AP.get(this), siData)); 

        if (this.dateInspected) {
            // TODO: Fix hlog usage - $log.info('dateINspected set on riDomain');
            //this.dateInspectedAsDate = new Date(this.dateInspected);
        }

    }

    clear() {
        AP.set(this, {});
        this.headerData = {};
        this.setNcData({});
        this.ncType = {};
        this.ncSerailMasterList = {};
        this.isNcNonTraceble = false;
        this.isNcLotControlled = false;
        this.isNcSerialized = false;
        this.highestLetter = '';
        this.createFlag = false;
        this.deleteFlag = false;
        this.saveFlag = false;
        this.cancelFlag = false;
        this.headerData = {};
        this.siResults = [];
        this.siAuth = {};
        this.vendorDetail = {};
        this.shipmentList = [];
        this.siPoRecord = {};
        this.siPartRecord = {};
        this.riPwadmin = {};
        this.siConfig = {};
        this.siInitData = {};
        this.siCritData = {};
        this.siRecord = {};
        this.ncType = {};
        this.currentSiRecordIndex = 0;
        this.ncSerailMasterList = {};
        this.isNcNonTraceble = false;
        this.isNcLotControlled = false;
        this.isNcSerialized = false;
        this.highestLetter = '';
        this.currentGridResults = [];
        this.selectedListRow = {};
        this.siConfig = {};
        this.enablePurchaseDetail = false;
      
    }

    getSiData() {
        return AP.get(this);
    }

    get risn() {
        return this.getSiData()['risn'];
    }

    get inspStatus() {
        return this.getSiData()['inspStatus'];
    }

    get lotQty() {
        return this.getSiData()['lotQty'];
    }

    get partNumber() {
        return this.getSiData()['partNumber'];
    }

    get partDescription() {
        return this.getSiData()['partDesc'];
    }

    get stepOrder() {
        return this.getSiData()['stepOrder'];
    }

    get subStepOrder() {
        return this.getSiData()['subStepOrder'];
    }

    get operationCode() {
        return this.getSiData()['operation'];
    }

    get commRefNumber() {
        return this.getSiData()['commRefNum'];
    }

    get partCriticalityCode() {
        return this.getSiData()['partCriticalityCode'];
    }

    get location() {
        return this.getSiData()['location'];
    }

    get warehouse() {
        return this.getSiData()['warehouse'];
    }

    get programCode() {
        return this.getSiData()['programCode'];
    }

    get workOrder() {
        return this.getSiData()['orderNum'];
    }

    get hostOrderNumber() {
        return this.getSiData()['hostOrderNumber'];
    }

    get drawingRev() {
        return this.getSiData()['drawingRev'];
    }

    get typeCode() {
        return this.getSiData()['typeCode'];
    }

    get dateInspected() {
        return this.getSiData()['dateInsp'];
    }

    get startedBy() {
        return this.getSiData()['startedBy'];
    }

    get factoryCode() {
        return this.getSiData()['factoryCode'];
    }

    get reinspect() {
        return this.getSiData()['reinspect'];
    }

    get qtyMrb() {
        return this.getSiData()['qtyMrb'];
    }

    set qtyMrb(qty) {
        this.qtyMrb = qty;
    }

    get qtyAccepted() {
        return this.getSiData()['qtyAccepted'];
    }

    set qtyAcccepted(qty) {
        this.getSiData()['qtyAccepted'] = qty;
    }

    get openQty() {
        return this.lotQty - (this.qtyAccepted + this.qtyMrb);
    }

    get serialList() {
        return this.getSiData()['serialList'];
    }

    get ipType() {
        return this.getSiData()['ipType'];
    }

    get fromState() {
        return this.getSiData().fromState;
    }

    get readOnly() {
        return this.getSiData().readOnly;
    }

    isSiClosed() {
        return this.inspStatus == 'C';
        //return angular.Equals(this.inspStatus,'C');
    }

    clearSIdata() {
        AP.set(this, {});
        // TODO: Fix hlog usage - $log.info('Clearing SI Domain data.');
    }

    dumpToLog() {
        /*
        angular.forEach(this.getTcData(), (value,key) => {
            // TODO: Fix hlog usage - $log.info('ipDomain [',key,'] [',value,']');
        });
        */
        // TODO: Fix hlog usage - $log.info('apDomain ', AP.get(this));
    }
    setSIAuth(riPwadmin:  RiPwadmin) {
        this.siAuth = riPwadmin;
    }

    getSIAuth() {
        return this.siAuth;
    }

    setSIList(siList: RiRecordListDTO[]) {
        this.siResults = siList;
    }

    getSIList() {
        return this.siResults;
    }

    setVendorDetail(Vendor) {
        this.vendorDetail = Vendor;
    }

    getVendorDetail() {
        return this.vendorDetail;
    }

    setShipmentList(shipment) {
        this.shipmentList = shipment;
    }

    getShipmentList() {
        return this.shipmentList;
    }

    setPORecord(poRecord) {
        this.siPoRecord = poRecord;
    }

    getPORecord() {
        return this.siPoRecord;
    }

    setPartRecord(partRecord) {
        this.siPartRecord = partRecord;
    }

    getPartRecord() {
        return this.siPartRecord;
    }

    setSiConfig(siConfigData: RiSetup) {
        this.siConfig = siConfigData;
    }

    getSiConfig() {
        return this.siConfig;
    }

    setDomainData(initData) {
        this.siInitData = initData;
    }

    getDomainData() {
        return this.siInitData;
    }

    setResultData(critdata) {
        this.siCritData = critdata;
    }

    getResultData() {
        return this.siCritData;
    }

    setSIRecord(param) {
        this.siRecord = param;
    }

    getSIRecord() {
        return this.siRecord;
    }

    setNcType(type) {
        this.ncType = type;
    }

    getNcType() {
        return this.ncType;
    }

    setNcData(result) {
        this.ncData = result;
    }

    getNcData() {
        return this.ncData;
    }

    setCurrentGridResults(results) {
        this.currentGridResults = results;
    }

    getCurrentGridResults() {
        return this.currentGridResults;
    }

    getSelectedListRow() {
        return this.selectedListRow;
    }

    setSelectedListRow(selectedListRow) {
        this.selectedListRow = selectedListRow;
    }

    setRiPwadmin(riPwadmin) {
        this.riPwadmin = riPwadmin;
    }

    getRiPwadmin() {
        return this.riPwadmin;
    }

}