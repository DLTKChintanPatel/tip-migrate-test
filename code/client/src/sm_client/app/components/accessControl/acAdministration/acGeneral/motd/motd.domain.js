// LINT_TAG F4ADA0FB55D27B28B188111B1A9603131781B82A2D3AC04207AD284EE300146C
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
        this.booleanFields = this.getBooleanFields();
        this.booleanExtFields = this.getBooleanExtFields();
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

    getBooleanFields() {
        return [
            "readEveryLogin",
            "appliesToAc",
            "appliesToCa",
            "appliesToGt",
            "appliesToIp",
            "appliesToNc",
            "appliesToRi",
            "appliesToSn",
            "appliesToSpc",
            "appliesToSr",
            "appliesToAm",
            "appliesToCh",
            "appliesToTm",
            "appliesToDm",
            "appliesToDmv",
            "appliesToSpr",
            "appliesToSfe",
            "dmvUnrestricted",
        ];
    }

    getBooleanExtFields() {
        return [
            "appliesToApq",
            "appliesToRsk",
            "appliesToFme",
            "appliesToCm",
        ];
    }

    static factory () {
        return new MotdDomain();
    }
}

export default MotdDomain;