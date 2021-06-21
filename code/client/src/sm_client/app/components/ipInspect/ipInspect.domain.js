// LINT_TAG 5E70DB66029088E75931FE996D1A0067F5619A1BD0EF414F721219D7924823CA
'use strict';
import $log from 'hlog';

const IP = new WeakMap();
class IpInspectDomain {
    constructor () {
        IP.set( this, {} );
        this.memoMap = new Map();
        this.showIpInspectHeader = true;
        this.isStateFromIpUIConfig = false;
        this.ipType = null;
        this.inspectDetails = { "ipRec": {} };
        this.origDetails = {};
        this.ipSelectRow = { };
        this.ipInspectListGridData = [];
        this.flagChange = false;
        this.lockedSn = 0;
        this.ncPwAdmin = {};
        this.ipSetup = {};
        this.isShopFloorIP = false;
        this.queryCheckBoxData = {};
        this.clearQueryCheckBoxData();
        this.allSelectedListRows = [];
        this.ncHoldStatusWorkflow = false;
        this.validationMap = new Map();
        this.processCodeByOperationStep = null;
        this.allAttachmentBarSettings = [];
        this.displayLabelID = {
            "workOrder":         'WORK_ORDER',
            "ncRecNum":          'RECEIVER_NUMBER',
            "ncPn":              'PART_NUMBER',
            "ncFactoryCode":     'FACTORY_CODE',
            "operationCode":     'OPERATION_CODE',
            "ncLocation":        'LOCATION',
            "ncProgramcode":     'PROGRAM_CODE',
            "ncPartCriticality": 'PART_CRITICALITY',
            "workCenter":        'WORK_CENTER',
            "ncContract":        'CONTRACT',
            "manufacturer":      'MANUFACTURER',
            "customerNumber":    'CUSTOMER_NUMBER',
            "workSupervisor":    'WORK_SUPERVISOR',
            "processCode":       'PROCESS_CODE',
            "partFamily":        'PART_FAMILY',
            "ncToolNum":         'TOOL_NUMBER',
            "binLocationCode":   'BIN_LOCATION',
            "ncPo":              'PO',
            "ncProject":         'PROJECT',
            "ncSupplier":        'SUPPLIER',
            "siteCode":          'SITE_CODE'
        };
    }

    clear () {
        IP.set( this, {} );
        this.isStateFromCaUIConfig = false;
        this.inspectDetails = { "ipRec": {} };
        this.origDetails = {};
        this.ipSelecRow = {};
        this.clearMemoText();
        this.clearQueryCheckBoxData();
        this.processCodeByOperationStep = null;
        this.allAttachmentBarSettings = [];
    }

    clearQueryCheckBoxData() {
        this.queryCheckBoxData.waitingInspection = true;
        this.queryCheckBoxData.startedInspection = false;
        this.queryCheckBoxData.completedInspection = false;
    }

    getFlagChange () {
        return this.flagChange;
    }

    setFlagChange ( newVal ) {
        this.flagChange = newVal ? true : false;
    }

    setIsStateFromIpUIConfig ( value ) {
        this.isStateFromIpUIConfig = value;
    }

    getIsStateFromIpUIConfig () {
        return this.isStateFromIpUIConfig;
    }

    getMemoText ( keyString ) {
        if ( this.memoMap.has( keyString ) ) {
            return this.memoMap.get( keyString );
        } else {
            return null;
        }
    }

    setMemoText ( keyString, keyValue ) {
        this.memoMap.set( keyString, keyValue );
    }

    clearMemoText () {
        this.memoMap.clear();
    }

    getIpType () {
        return this.ipType;
    }

    setIpType ( type ) {
        this.ipType = type;
    }

    getNcPwAdmin () {
        return this.ncPwAdmin;
    }

    setNcPwAdmin ( ncPwAdmin ) {
        this.ncPwAdmin = ncPwAdmin;
    }

    static factory () {
        return new IpInspectDomain();
    }
}

export default IpInspectDomain;
