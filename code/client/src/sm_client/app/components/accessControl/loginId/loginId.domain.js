// LINT_TAG 63B426C4E9B95410C7C28F9D1AFF581329EE53CC0B157749326A494744D60D2D
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class LoginIdDomain {
    constructor () {
        this.clear();
        // this.mapSource = [];
        // this.memoMap = new Map();
    }

    clear () {
        AP.set( this, {} );
        this.loginIdGridData = [];
        this.currentLoginIdGridResults = [];
        this.loginIdCountryCodeGridData = [];
        this.currentSelectedLoginIdRecord = {};
        this.currentSelectedLoginIdDetail = {};
        this.preserveCurrentSelectedLoginIdDetail = {};
        this.preserveLoginIdCountryCodeGridData = {};
        this.currentBusinessUnitDetail = {};
        this.preserveCurrentBusinessUnitDetail = {};
        this.addedCountryCodeList = [];
        this.deletedCountryCodeList = [];
        this.digitalSignatureAttachmentSettings = {};
        this.isEditMode = false;
        this.currentBusinessUnitDataModified = false;
        this.loginIdDataModified = false;
        this.countryCodeDataModified = false;
        this.isCreatingNew = false;
        this.showingInactiveRecords = false;
        this.currentRecordIndex = 0;
        this.loginIdQuery = {
            activeRecords: true
        };
    }

    dumpToLog () {
        $log.info( 'loginiddomain ', AP.get( this ) );
    }

    static factory () {
        return new LoginIdDomain();
    }
}

export default LoginIdDomain;
