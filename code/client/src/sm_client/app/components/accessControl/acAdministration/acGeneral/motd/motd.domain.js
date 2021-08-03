// LINT_TAG 38D6D4D9953CB8EA2023ED419AAE16CE2DFA016DBB1027E09C5FD140CB77189D
'use strict';
import $log from 'hlog';

const MOTD = new WeakMap();
class MotdDomain {
    constructor () {
        MOTD.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.includeChild = false;
        this.queryData = [];
        this.queryData.toggledCheck = true;
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentMotdGridResults = [];
        this.accessType = "";
        this.readOnly = false;
        this.allAttachmentBarSettings = [];
        this.assetTypeStockRoomList = [];
        this.gtAccessList = [];
    }

    clear () {
        MOTD.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'motdDomain ', MOTD.get( this ) );
    }

    getStockRoomDetailDescription(gtAccess) {
        return gtAccess.gtype + " " + gtAccess.stockRoom + " - " + gtAccess.gtTypeDesc;
    }

    static factory () {
        return new MotdDomain();
    }
}

export default MotdDomain;