// LINT_TAG 7B420BD019636E666726BC206D8512E0C3D876492634EA0C1C581E8276766639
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
