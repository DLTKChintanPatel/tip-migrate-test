// LINT_TAG F280780A0EDF8A418346EAF4805F3FE2DC7834FA6624C6C98FE6D63B638319F2
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TraceableConfigurationDomain {
    constructor () {
        this.clear();
    }

    clear () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
        this.fullView = true;
        this.showTraceCodes = true;
        this.partNumberList = [];
        this.snPwadmin = null;
        this.partList = [];
        this.snUpperLevel = {};
        this.lockedSn = 0;
        this.currentGridResults = [];
        this.currentRowIndex = 0;
        this.tcSelectedRow = null;
        this.isRowUpdated = false;
        this.navigatingFromTcCompletionApprovalModal = false;
        this.snUpperLevelFromModal = {};
        this.allSelectedListRows = [];
        this.tcListLoadedFromSFE = false;
        this.listRefreshForDetail = false;
        this.allAttachmentBarSettings = [];
    }

    dumpToLog () {
        $log.info( 'traceableConfigurationDomain ', AP.get( this ) );
    }

    static factory () {
        return new TraceableConfigurationDomain();
    }
}

export default TraceableConfigurationDomain;