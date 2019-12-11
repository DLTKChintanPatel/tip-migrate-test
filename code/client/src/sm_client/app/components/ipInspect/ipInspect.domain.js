// LINT_TAG 12688FF23618296AEDD1026FE80A900824D4DBFF5F3F0A23788E180534A63102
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
    }

    clear () {
        IP.set( this, {} );
        this.isStateFromCaUIConfig = false;
        this.inspectDetails = { "ipRec": {} };
        this.origDetails = {};
        this.ipSelecRow = {};
        this.clearMemoText();
        this.clearQueryCheckBoxData();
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
