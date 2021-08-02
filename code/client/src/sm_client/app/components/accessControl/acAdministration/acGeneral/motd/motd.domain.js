// LINT_TAG A16C65C0560F3B5AD337E283F6C179E6FA8940A984296FFA5EB5E24E7E910A64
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

    prepareAssetTypeStockRoomDescString(gtAccess) {
        return gtAccess.gtype + " " + gtAccess.stockRoom + " - " + gtAccess.gtTypeDesc;
    }

    static factory () {
        return new MotdDomain();
    }
}

export default MotdDomain;