// LINT_TAG 9FEE5704C5076F5AE67C77D80851A83B48D4B0F5FFC3DC174544A45304D42444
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
