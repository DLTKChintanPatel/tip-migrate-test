// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';
import $log from '../../../../scripts/hiram-logger.js';

import { Injectable } from '@angular/core';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component.js';
import {EventQueueService} from '../../../appEvent/event.queue.service';

const AP = new WeakMap();
@Injectable({
  providedIn: 'root',
})
export class CountryCodeDomain extends EventQueueService implements DomainInterface {
    currentRecordIndex: any;
    currentCountryCodeGridResults: any;
    recordEdited: any;
    currentSelectedRecord: any;
    originalGridData: any;
    newRecord: boolean;
    saveDataDisable: boolean;
    queryData: { active: boolean; countryName: string; countryCode: string};
    businessUnit: string;
    firstLoad: boolean;
    dataGrid: GridComponent;

    constructor () {
        super();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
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
}
