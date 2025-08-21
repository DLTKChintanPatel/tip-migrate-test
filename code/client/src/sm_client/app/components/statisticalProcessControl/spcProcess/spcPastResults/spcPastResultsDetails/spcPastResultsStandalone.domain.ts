// LINT_TAG 3B77310B9D81EE10B58394C966C2CBF4E75A035A20F9FCC710282565C8429E6
'use strict';
import { Injectable } from '@angular/core';
import DataSource from 'devextreme/data/data_source';
// TODO: Fix hlog import - import $log from "hlog";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

const AP = new WeakMap();
@Injectable({
    providedIn: 'root',
})
export class SpcPastResultsCodeDomain implements DomainInterface{
    currentSelectedRecord: any;
    currentRecordIndex: number;
    gridData: any[];
    originalData: any[];
    gridDataResults: any[];
    points: any[];
    firstLoad: boolean;
    mapSource: any;
    readOnly: boolean;
    standalone: boolean;
    query: any;
    userData: any;

    constructor () {
        this.clear();
    }

    clear () {
        AP.set( this, {} );
        this.currentSelectedRecord = {};
        this.currentRecordIndex = 0;
        this.gridData = [];
        this.originalData = [];
        this.gridDataResults = [];
        this.points = [];
        this.firstLoad = true;
        this.mapSource = {};
        this.readOnly = false;
        this.standalone = true;
        this.query = {
            active: true
        }
    }

    createMapSource() {
        this.mapSource = new DataSource({
            store: this.gridData.slice(),
            paginate: false
        });
    }

    dumpToLog () {
        // TODO: Fix hlog usage - $log.info( 'spcPastResultsCodeDomain ', AP.get( this ) );
    }   

    onBusinessUnitUpdated(userData: any) {
        this.setUserData(userData)
    }

    setUserData(userData: any) {
        this.userData = userData;
    }

    shouldClear(userData: any): boolean {
        return (userData && this.userData && this.userData.businessUnit !== userData.businessUnit)
    }

}

