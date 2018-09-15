// LINT_TAG A5A12CE35B5B68FADDC2EE3F458F5C8E8048EAD75691857F774402DAF514FC8A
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
