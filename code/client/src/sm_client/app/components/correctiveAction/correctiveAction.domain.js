'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CorrectiveActionDomain {
    constructor () {
        AP.set( this, {} );
        this.caResults = {};
        this.caRecords = {};
        this.caPwadmin = {};
        this.isStateFromCaUIConfig = false;
        this.selectedListRow = null;
        this.currentCaRecordIndex = 0;
        this.currentGridResults = [];
        this.caList = [];
        this.mapSource = [];
        this.memoMap = new Map();
        this.isCAFromAM = false;
    }

    setCaGridList ( list ) {
        this.caList = list;
    }

    getCaGridList () {
        return this.caList;
    }

    getSelectedListRow () {
        return this.selectedListRow;
    }
    setSelectedListRow ( selectedListRow ) {
        this.selectedListRow = selectedListRow;
    }

    setCurrentGridResults ( results ) {
        this.currentGridResults = results;
    }

    getCurrentGridResults () {
        return this.currentGridResults;
    }

    clear () {
        AP.set( this, {} );
        //this.setCAList({});
        //this.setDomainData({});
        this.isStateFromCaUIConfig = false;
        this.clearMemoText();
    }

    dumpToLog () {
        $log.info( 'apDomain ', AP.get( this ) );
    }

    setCaPwadmin ( caPwadmin ) {
        this.caPwadmin = caPwadmin;
    }

    getCaPwadmin () {
        return this.caPwadmin;
    }

    setCAList ( caList ) {
        this.caResults = caList;
    }

    getCAList () {
        return this.caResults;
    }

    setDomainData ( result ) {
        this.caRecords = result;
    }

    setCaType ( caType ) {
        this.caRecords.caTypes = caType;
    }

    getCaType () {
        return this.caRecords.caTypes;
    }

    setIsStateFromCaUIConfig ( value ) {
        this.isStateFromNcUIConfig = value;
    }

    getIsStateFromCaUIConfig () {
        return this.isStateFromNcUIConfig;
    }

    getDomainData () {
        return this.caRecords;
    }

    setCaRecord ( caRecord ) {
        this.caRecords.caResults = caRecord;
    }

    getCaRecord () {
        return this.caRecords.caResults;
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

    static factory () {
        return new CorrectiveActionDomain();
    }
}

export default CorrectiveActionDomain;