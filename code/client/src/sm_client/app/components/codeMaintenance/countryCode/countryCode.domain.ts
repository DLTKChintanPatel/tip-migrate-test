// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';
import $log from '../../../../scripts/hiram-logger.js';

const AP = new WeakMap();
class CountryCodeDomain implements DomainInterface{
    currentRecordIndex: any;
    currentCountryCodeGridResults: any;
    recordEdited: any;
    currentSelectedRecord: any;
    originalGridData: any;
    newRecord: boolean;
    saveDataDisable: boolean;
    queryData: { active: boolean; countryName: String; countryCode: String};
    businessUnit: string;
    firstLoad: boolean;

    constructor () {
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !userData || !this.businessUnit || this.businessUnit !== userData.businessUnit
    }

    clear () {
        AP.set( this, {} );
        this.queryData = {
            active: true,
            countryName: null,
            countryCode: null
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentCountryCodeGridResults = [];
        this.firstLoad = false;
    }

    dumpToLog () {
        $log.info( 'countryCodeDomain ', AP.get( this ) );
    }   

    static factory () {
        return new CountryCodeDomain();
    }
}

export default CountryCodeDomain;