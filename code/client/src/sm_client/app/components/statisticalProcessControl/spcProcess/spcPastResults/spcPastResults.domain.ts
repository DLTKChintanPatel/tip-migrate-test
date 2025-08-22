// LINT_TAG C896E61256600FA793F780F7B5BDEA9D438E8A131D784EAFF08DD8D97B62AF24
'use strict';
import { Injectable } from '@angular/core';
import DataSource from 'devextreme/data/data_source';
// TODO: Fix hlog import - import $log from "hlog";
import { EventQueueService } from '../../../../appEvent/event.queue.service';
import { SpcPointDTO } from 'src/sm_client/app/common/dataservice/dto/spcPointDTO.model';
import { SpcSubgroupDTO } from 'src/sm_client/app/common/dataservice/dto/spcSubgroupDTO.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type SpcPastResultsGroupEventTypes= "LANGUAGE_READY" | "UPDATE_LANG" | "SPC_PAST_RESULTS_RECORD_CHANGED";
const AP = new WeakMap();
@Injectable({
    providedIn: 'root',
})
export class SpcPastResultsDomain extends EventQueueService<SpcPastResultsGroupEventTypes, any> implements DomainInterface{
    currentSelectedRecord: SpcSubgroupDTO;
    currentRecordIndex: number;
    gridData: SpcSubgroupDTO[];
    originalData: SpcSubgroupDTO[];
    gridDataResults: any[];
    points: any[];
    firstLoad: boolean;
    mapSource: any;
    standalone: boolean;
    readOnly: boolean;
    caPwadmin: any;
    sessionAvailable: boolean;
    query: any;
    userData: any;
    constructor () {
        super();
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
        this.standalone = false;
        this.readOnly = false;
        this.caPwadmin = {};
        this.sessionAvailable = false;
        this.query = {
            active: true
        }
    }
    
    createMapSource() {
        this.mapSource = new DataSource({
            store: this.gridData ? this.gridData.slice() : [],
            paginate: false
        });
    }

    dumpToLog () {
        // TODO: Fix hlog usage - $log.info( 'spcPastResultsDomain ', AP.get( this ) );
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

