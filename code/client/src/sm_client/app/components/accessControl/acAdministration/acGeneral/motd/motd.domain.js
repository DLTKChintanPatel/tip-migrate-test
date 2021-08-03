// LINT_TAG FA14C73B6DDB1E84B69D0A564BF04155DB1491B600D8EA9B8D6C83318C55673A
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
        return gtAccess.gtype + " " + gtAccess.stockRoom + " - " + (gtAccess.gtTypeDesc != null ? gtAccess.gtTypeDesc : "");
    }

    static factory () {
        return new MotdDomain();
    }
}

export default MotdDomain;