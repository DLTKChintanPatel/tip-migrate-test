'use strict';
import $log from 'hlog';

const NC = new WeakMap();
class NonconformanceDomain {
    constructor () {
        NC.set( this, {} );
        this.ncResults = [];
        this.ncData = {};
        this.siState = null;
        this.ncType = {};
        this.ncSerailMasterList = {};
        this.isNcNonTraceble = false;
        this.isNcLotControlled = false;
        this.isNcSerialized = false;
        this.highestLetter = '';
        this.isStateFromNcUIConfig = false;
        this.memoMap = new Map();

        this.currentNcRecordIndex = 0;
        this.currentGridResults = [];
        this.selectedListRow = null;
        this.pwAdmin = [];
        this.processEnabled = false;
        this.reassignEnabled = false;
        this.lockedNcsn = 0;
    }

    dumpToLog () {
        /*
        angular.forEach(this.getTcData(), (value,key) => {
            $log.info('ipDomain [',key,'] [',value,']');
        });
        */
        $log.info( 'ncDomain ', NC.get( this ) );
    }

    clear () {
        NC.set( this, {} );
        // this.setNcList({});
        // this.setNcData({});
        this.ncType = {};
        this.ncData = {};
        this.siState = null;
        this.ncRecord = {};
        this.ncSerailMasterList = {};
        this.isNcNonTraceble = false;
        this.isNcLotControlled = false;
        this.isNcSerialized = false;
        this.highestLetter = '';
        this.clearMemoText();
    }

    setPwadmin ( pwadmin ) {
        this.pwAdmin = pwadmin;
    }

    getPwadmin () {
        return this.pwAdmin;
    }

    setCurrentGridResults ( results ) {
        this.currentGridResults = results;
    }

    getCurrentGridResults () {
        return this.currentGridResults;
    }

    getSelectedListRow () {
        return this.selectedListRow;
    }

    setSelectedListRow ( selectedListRow ) {
        this.selectedListRow = selectedListRow;
    }

    setNcList ( ncList ) {
        this.ncResults = ncList;
    }

    getNcList () {
        return this.ncResults;
    }

    setNcData ( result ) {
        this.ncData = result;
    }

    getNcData () {
        return this.ncData;
    }

    setSiStateData ( result ) {
        this.siState = result;
    }

    getSiStateData () {
        return this.siState;
    }

    setNcType ( type ) {
        this.ncType = type;
    }

    getNcType () {
        return this.ncType;
    }

    setIsStateFromNcUIConfig ( value ) {
        this.isStateFromNcUIConfig = value;
    }

    getIsStateFromNcUIConfig () {
        return this.isStateFromNcUIConfig;
    }

    getNcSerialMasterList () {
        this.ncSerailMasterList;
    }

    setNcSerialMasterList ( list ) {
        this.ncSerailMasterList = list;
    }

    setIsNcSerialized ( isNcSerialized ) {
        this.isNcSerialized = isNcSerialized;
    }

    getIsNcSerialized () {
        return this.isNcSerialized;
    }

    setIsNcLotControlled ( isNcLotControlled ) {
        this.isNcLotControlled = isNcLotControlled;
    }

    getIsNcLotControlled () {
        return this.isNcLotControlled;
    }

    setIsNcNonTraceble ( isNcNonTraceble ) {
        this.isNcNonTraceble = isNcNonTraceble;
    }

    getIsNcNonTraceble () {
        return this.isNcNonTraceble;
    }

    setHighestLetter ( highestLetter ) {
        this.highestLetter = highestLetter;
    }

    getHighestLetter () {
        return this.highestLetter;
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

    getProcessEnabled () {
        return this.processEnabled;
    }

    setProcessEnabled ( processEnabled ) {
        this.processEnabled = processEnabled;
    }

    getReassignEnabled () {
        return this.reassignEnabled;
    }

    setReassignEnabled ( reassignEnabled ) {
        this.reassignEnabled = reassignEnabled;
    }

    static factory () {
        return new NonconformanceDomain();
    }
}

export default NonconformanceDomain;