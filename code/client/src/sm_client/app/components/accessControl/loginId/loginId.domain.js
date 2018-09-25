// LINT_TAG 89BED08604A6F85EC4A79FD8C60424BC95803262674689FDF9A32AD413769DFC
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
        this.currentSelectedLoginIdRecord = {};
        this.currentSelectedLoginIdDetail = {};
        this.addedCountryCodeList = [];
        this.deletedCountryCodeList = [];
        //TODO: Need to move this in current business unit tab controller when we will start working on current business unit tab data load
        this.workShifts = [{'id': 1, 'name': 'Day'}];
        this.isEditMode = false;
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
