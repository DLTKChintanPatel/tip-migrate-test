// LINT_TAG E40A51066369DECA02F693F1D7F34C4D35268F025CF05B52B5AD77EB1A892770
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class SourceInspectionDomain {
    constructor() {
        AP.set(this, {});
        this.siResults = [];
        this.siAuth = {};
        this.vendorDetail = {};
        this.shipmentList = {};
        this.siPoRecord = {};
        this.siPartRecord = {};
        this.riPwadmin = {};
        this.siConfig = {};
        this.siInitData = {};
        this.siCritData = {};
        this.siRecord = {};
        this.psPwadmin = {};
        this.ncType = {};
        this.currentSiRecordIndex = 0;
        this.ncSerailMasterList = {};
        this.isNcNonTraceble = false;
        this.isNcLotControlled = false;
        this.isNcSerialized = false;
        this.highestLetter = '';
        this.currentGridResults = [];
        this.selectedListRow = null;
        this.siConfig = null;
        this.enablePurchaseDetail = false;
        this.createFlag = false;
        this.deleteFlag = false;
        this.saveFlag = false;
        this.cancelFlag = false;
    }
    /* MUST BE JSON/OBJECT */
    addSiData(siData) {
        AP.set(this, angular.merge(AP.get(this), siData));

        if (this.dateInspected) {
            $log.info('dateINspected set on riDomain');
            //this.dateInspectedAsDate = new Date(this.dateInspected);
        }

        this.dumpToLog();
    }

    clear() {
        AP.set(this, {});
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
        this.getSiData()['qtyMrb'] = qty;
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
        $log.info('Clearing SI Domain data.');
    }

    dumpToLog() {
        /*
        angular.forEach(this.getTcData(), (value,key) => {
            $log.info('ipDomain [',key,'] [',value,']');
        });
        */
        $log.info('apDomain ', AP.get(this));
    }
    setSIAuth(riPwadmin) {
        this.siAuth = riPwadmin;
    }

    getSIAuth() {
        return this.siAuth;
    }

    setSIList(siList) {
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

    setSiConfig(siConfigData) {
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

    setPsPwadmin(param) {
        this.psPwadmin = param;
    }

    getPsPwadmin() {
        return this.psPwadmin;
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

    static factory () {
        return new SourceInspectionDomain();
    }
}

export default SourceInspectionDomain;
