// LINT_TAG 2892EDAE415C6DFEE10D0ECA23997356AF5451DF683F87DD7B893BAFCB627AED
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
        //TODO: Need to move this in current business unit tab controller when we will start working on current business unit tab data load
        this.workShifts = [{'id': 1, 'name': 'Day'}];
        this.isEditMode = false;
        this.currentBusinessUnitDataModified = false;
        this.loginIdDataModified = false;
        this.countryCodeDataModified = false;
        this.isCreatingNew = false;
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
