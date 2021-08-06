// LINT_TAG 97784B2DE2D489BB21EC6E61749C2BD48A658C001D6460E94C95865301B9298A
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
        this.hideCheckAllBtn = false;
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