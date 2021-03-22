// LINT_TAG A014EB6968F3D8AB5A9ED04234188F4D01DE982BBA0CF4D86A11C1F2932A0426
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TraceableConfigurationDomain {
    constructor () {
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
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'traceableConfigurationDomain ', AP.get( this ) );
    }

    static factory () {
        return new TraceableConfigurationDomain();
    }
}

export default TraceableConfigurationDomain;