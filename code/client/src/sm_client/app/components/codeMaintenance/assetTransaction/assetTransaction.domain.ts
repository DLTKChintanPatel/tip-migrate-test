// LINT_TAG 990BE70522005F41B0DFEDE6CDD7FA793446B617DAAEBCEF5533486FFECC3DC4
'use strict';
import { Injectable } from '@angular/core';
import DataSource from 'devextreme/data/data_source';
import $log from 'hlog';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { GtTransRecordDTO } from '../../../common/dataservice/dto/gtTransRecordDTO.model';
import { PaginatedGridDomain } from '../../tipBasicComponents/grid/paginatedGrid.domain';
import { QueryBuilderConfig, QueryBuilderQueryType } from '../../tipBasicComponents/query-builder/query-builder.types';

export type AssetInstructionEventTypes = 'UPDATE_LANG' | 'SAVE_DATA' | 'RECORD_CHANGED' | 'CANCEL_DATA'  | 'CREATE_DATA' | 'DELETE_DATA' | 'SEND_QB_PREP' | 'PREP_QUERYBUILDER';

const AP = new WeakMap();
@Injectable({
    providedIn: 'root',
})
export class AssetTransactionDomain extends PaginatedGridDomain<GtTransRecordDTO, AssetInstructionEventTypes> implements DomainInterface{
    mapSource: DataSource;
    active: boolean;
    queryData: any;
    recordEdited: boolean;
    newRecord: boolean;
    saveDataDisable: boolean;
    originalGridData: GtTransRecordDTO[];
    currentSelectedRecord: any;
    currentGridResults: any[];
    viewOnly: boolean;
    currentRecordIndex: any;
    qfQuery: QueryBuilderQueryType;
    screenIsViewOnly: any;
    userData: any;
    private readonly KEY_NAME = 'compositeKey';
    
    constructor () {
        super();
        AP.set( this, {} );
        this.mapSource = new DataSource({});
        this.active = true;
        this.queryData = {};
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
        this.initGridStateInfo();
    }

    dumpToLog () {
        $log.info( 'AssetTransactionDomain ', AP.get( this ) );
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

    initGridStateInfo() {
        this.resetGridStateInfo(this.getKeyName());
    }

    getKeyName(): string {
        return this.KEY_NAME;
    } 
}
