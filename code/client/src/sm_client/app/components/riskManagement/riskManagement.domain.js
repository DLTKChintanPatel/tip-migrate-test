// LINT_TAG 699AB68229C7F7E5AAB463BE468CAEB4F127FCB081D8F73E04937F232016C1BD
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class RiskManagementDomain {
    constructor () {
        AP.set( this, {} );
        this.currentGridResults = [];
        this.originalRskGridData = [];
        this.selectedRskListRow = null;
        this.allSelectedRskListRows = [];
        this.currentRskRecordIndex = 0;
        this.query = null;
        this.isRskCreating = false;
        this.isRskUpdating = false;
        this.headerInfo = {};
        this.originalCurrentSelectedRow = null;
        this.rskPwadmin = null;
        this.lockedSnInCurrentSession = 0;
        this.currentRecordLockedByOther = false;
        this.recordLockStatusMessage = "";
        this.rskData = {};
        this.categoryList = [];
        this.riskAssessmentLevelList = [];
        this.currentTab = "";
        this.clear ();
    }

    clear () {
        AP.set( this, {} );
        this.rskPwadmin = {};
        this.rskData = {};
        this.processEnabled = false;
        this.userHasEditAccess = false;
        this.subscribedRecords = [];
    }

    static factory () {
        return new RiskManagementDomain();
    }
}

export default RiskManagementDomain;
