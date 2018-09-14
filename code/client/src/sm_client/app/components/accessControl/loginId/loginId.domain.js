// LINT_TAG 1AE5A9898F24877B595AA0033D632D80EBA09A6FD29726C111BF47A4CF3EE335
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class LoginIdDomain {
    constructor () {
        AP.set( this, {} );
        // this.mapSource = [];
        // this.memoMap = new Map();
        this.loginIdCountryCodeGridData = [{'countryCode': 'BD', 'countryName': 'Bangladesh'}];
        this.currentSelectedLoginIdCountryCodeRecord = {};
	this.workShifts = [{'id': 1, 'name': 'Day'}]
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'loginiddomain ', AP.get( this ) );
    }

    static factory () {
        return new LoginIdDomain();
    }
}

export default LoginIdDomain;
