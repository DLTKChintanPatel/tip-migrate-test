// LINT_TAG A13E7615278BF2EAEF370F4CF7E06EE86CF77D972A16BD5F073BFEF5CFB6FFA6
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class DMTaskCodeDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
    }

    createRecord(){
        this.recordEdited = true;
        this.newRecord = true;
        this.saveDataDisable = false;
    }

    recordIsEdited(){
        this.recordEdited = true;
        this.saveDataDisable = false;
    }

    saveCancel(){
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'DMTaskCodeDomain ', AP.get( this ) );
    }   

    static factory () {
        return new DMTaskCodeDomain();
    }
}

export default DMTaskCodeDomain;