// LINT_TAG 9671188D2EAFFB8E326F8CEA0109B502DC1D7D8790601F75F9F17F687FF457EE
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
