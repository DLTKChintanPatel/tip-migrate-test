'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TraceableConfigurationDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
        this.fullView = false;
        this.showTraceCodes = true;
        this.partNumberList = [];
        this.snPwadmin = null
        this.partList = [];
        this.snUpperLevel = {};
        
        // Session variable for opeartion field
        this.tcSessionObject = {}
        this.tcSessionObject.enableSessionVar = false;
        this.tcSessionObject.confirmSessionVarUse =  false;
        this.tcSessionObject.defaultOpCodeForTc = null;
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'traceableConfigurationDomain ', AP.get( this ) );
    }

    getTcSessionObjectEnableFlag(){
        return this.tcSessionObject.enableSessionVar;
    }

    setTcSessionObjectEnableFlag(enableSessionVar){
        this.tcSessionObject.enableSessionVar = enableSessionVar;
    }

    getTcSessionObjectConfirmSessionUseFlag(){
        return this.tcSessionObject.confirmSessionVarUse;
    }

    setTcSessionObjectConfirmSessionUseFlag(confirmSessionVarUse){
        this.tcSessionObject.confirmSessionVarUse = confirmSessionVarUse;
    }

    getTcSessionObjectDefaultOpCodeForTc(){
        return this.tcSessionObject.defaultOpCodeForTc;
    }

    setTcSessionObjectDefaultOpCodeForTc(){
        this.tcSessionObject.defaultOpCodeForTc = defaultOpCodeForTc;
    }

    static factory () {
        return new TraceableConfigurationDomain();
    }
}

export default TraceableConfigurationDomain;