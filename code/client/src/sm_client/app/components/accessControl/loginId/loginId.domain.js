// LINT_TAG 6CCCA4A312F86B9640CE1FE2C7FA8C68B6434F5ECB14A369392083BD498F7E6E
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
        //TODO: Need to move this in Logins tab controller when we will start working on Login tab data load
        this.loginIdCountryCodeGridData = [{'countryCode': 'BD', 'countryName': 'Bangladesh'}];
        this.currentSelectedLoginIdCountryCodeRecord = {};
        //TODO: Need to move this in current business unit tab controller when we will start working on current business unit tab data load
        this.workShifts = [{'id': 1, 'name': 'Day'}];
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
