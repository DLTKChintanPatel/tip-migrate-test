// LINT_TAG 990BE70522005F41B0DFEDE6CDD7FA793446B617DAAEBCEF5533486FFECC3DC4
'use strict';
import { Injectable } from '@angular/core';
import DataSource from 'devextreme/data/data_source';
// TODO: Fix hlog import - import $log from "hlog";
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { GtTransRecordDTO } from 'src/sm_client/app/common/dataservice/dto/gtTransRecordDTO.model';
import { DomainInterface } from "../../../interfaces/domain.interface";

export type AssetInstructionEventTypes = 'UPDATE_LANG' | 'SAVE_DATA' | 'RECORD_CHANGED' | 'CANCEL_DATA'  | 'CREATE_DATA' | 'DELETE_DATA' | 'SEND_QB_PREP' | 'PREP_QUERYBUILDER';

const AP = new WeakMap();
@Injectable({
    providedIn: 'root',
})
export class AssetTransactionDomain extends EventQueueService<AssetInstructionEventTypes, any> implements DomainInterface{
    mapSource: DataSource;
    active: boolean;
    queryData: any;
    userData: any;
    recordEdited: boolean;
    newRecord: boolean;
    saveDataDisable: boolean;
    originalGridData: GtTransRecordDTO[];
    currentSelectedRecord: any;
    currentGridResults: any[];
    viewOnly: boolean;
    currentRecordIndex: any;
    qfQuery: any;
    screenIsViewOnly: any;
    
    constructor () {
        super();
        AP.set( this, {} );
        this.mapSource = new DataSource({});
        this.active = true;
        this.queryData = {};
        this.userData = {};
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentSelectedRecord = {};
        this.currentGridResults = [];
    }

    createRecord() {
        this.recordEdited = true;
        this.newRecord = true;
        this.saveDataDisable = false;
    }

    recordIsEdited() {
        this.recordEdited = true;
        this.saveDataDisable = false;
    }

    saveCancel() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        // TODO: Fix hlog usage - $log.info( 'AssetTransactionDomain ', AP.get( this ) );
    }

    onBusinessUnitUpdated(userData: any) {
        this.setUserData(userData)
    }

    setUserData(userData: any) {
        this.userData = userData;
    }

    shouldClear(userData: any): boolean {
        return (userData && this.userData && this.queryData.businessUnit !== userData.businessUnit)
    }

}
