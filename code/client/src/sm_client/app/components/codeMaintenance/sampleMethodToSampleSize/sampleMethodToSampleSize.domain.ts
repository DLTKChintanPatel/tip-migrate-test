// LINT_TAG EF039639B1AE80142D0E39AF530D49DD419574CF3DFC777F1206331023962289
'use strict';
import { Injectable } from '@angular/core';
// TODO: Fix hlog import - import $log from "hlog";
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { GAqlSample } from 'src/sm_client/app/common/dataservice/domain/GAqlSample.model';
import { GSamplePlans } from 'src/sm_client/app/common/dataservice/domain/GSamplePlans.model';
import { SampleMethodListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sampleMethodListRequestDTO.model';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { DomainInterface } from "../../../interfaces/domain.interface";

export type SampleMethodToSampleSizeEventTypes =
    'UPDATE_LANG' |
    'SAMPLE_METHOD_RECORD_CHANGED';

const AP = new WeakMap();

@Injectable({
    providedIn: 'root',
})
export class SampleMethodToSampleSizeDomain extends EventQueueService<SampleMethodToSampleSizeEventTypes, any> implements DomainInterface {
    active: boolean;
    recordEdited: boolean;
    newRecord: boolean;
    saveDataDisable: boolean;
    originalGridData: GSamplePlans[];
    currentSampleMethodListGridData: GSamplePlans[];
    originalSizeGridData: GAqlSample[];
    sampleMethodToSampleSizeListData: GAqlSample[];
    currentSampleMethodToSampleSizeGridResults: GAqlSample[];
    currentSelectedIndex: number;
    currentSelectedRecord: GSamplePlans;
    currentSampleSizeRecord: GAqlSample;
    currentSampleSizeIndex: number;
    loadData: boolean;
    query: SampleMethodListRequestDTO;
    businessUnit: string;
    screenReadOnly: boolean;
    accessType: string;
    sampleMethodGridComponent: GridComponent;
    sampleSizeGridComponent: GridComponent;
    firstLoad: boolean;
    sampleMethodGridListState: any;
    sampleSizeGridListState: any;
    menuAccessKey: string;

    constructor () {
        super();
        this.clear();
        this.menuAccessKey = "MDfrmSampleMethodToSize953";
    }

    getOriginalGridData(): GSamplePlans[] {
        return this.originalGridData;
    }

    setOriginalGridData(originalGridData: GSamplePlans[]) {
        this.originalGridData = originalGridData;
    }

    getCurrentSampleMethodListGridData(): GSamplePlans[] {
        return this.currentSampleMethodListGridData;
    }

    setCurrentSampleMethodListGridData(currentSampleMethodListGridData: GSamplePlans[]) {
        this.currentSampleMethodListGridData = currentSampleMethodListGridData;
    }

    getCurrentSelectedRecord(): GSamplePlans {
        return this.currentSelectedRecord;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GSamplePlans) {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    getCurrentSelectedIndex(): number {
        return this.currentSelectedIndex;
    }

    setCurrentSelectedIndex(currentSelectedIndex: number) {
        this.currentSelectedIndex = currentSelectedIndex;
    }

    getSampleMethodGridListState() {
        return this.sampleMethodGridListState;
    }

    setSampleMethodGridListState(sampleMethodGridListState: any) {
        this.sampleMethodGridListState = sampleMethodGridListState
    }

    getOriginalSizeGridData(): GAqlSample[] {
        return this.originalSizeGridData;
    }

    setOriginalSizeGridData(originalSizeGridData: GAqlSample[]) {
        this.originalSizeGridData = originalSizeGridData;
    }

    getSampleMethodToSampleSizeListData(): GAqlSample[] {
        return this.sampleMethodToSampleSizeListData;
    }

    getCurrentSampleMethodToSampleSizeGridResults(): GAqlSample[] {
        return this.currentSampleMethodToSampleSizeGridResults;
    }

    setCurrentSampleMethodToSampleSizeGridResults(currentSampleMethodToSampleSizeGridResults: GAqlSample[]) {
        this.currentSampleMethodToSampleSizeGridResults = currentSampleMethodToSampleSizeGridResults;
    }

    getCurrentSampleSizeRecord(): GAqlSample {
        return this.currentSampleSizeRecord;
    }

    setCurrentSampleSizeRecord(currentSampleSizeRecord: GAqlSample) {
        this.currentSampleSizeRecord = currentSampleSizeRecord;
    }

    getCurrentSampleSizeIndex(): number {
        return this.currentSampleSizeIndex;
    }

    setCurrentSampleSizeIndex(currentSampleSizeIndex: number) {
        this.currentSampleSizeIndex = currentSampleSizeIndex;
    }

    getSampleSizeGridListState(): any {
        return this.sampleSizeGridListState;
    }

    setSampleSizeGridListState(sampleSizeGridListState: any) {
        this.sampleSizeGridListState = sampleSizeGridListState;
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !userData || !this.businessUnit || this.businessUnit !== userData.businessUnit;
    }

    clear () {
        AP.set(this, {});
        this.active = true;
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentSelectedIndex = -1;
        this.currentSelectedRecord = {};
        this.currentSampleMethodListGridData = [];
        this.loadData = true;
        this.query = {};
        this.firstLoad = false;
        this.originalSizeGridData = [];
        this.sampleMethodToSampleSizeListData = [];
        this.currentSampleMethodToSampleSizeGridResults = [];
        this.currentSampleSizeRecord = {};
        this.currentSampleSizeIndex = -1;

    }

    clearDomainFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    recordIsEdited() {
        this.recordEdited = true;
        this.saveDataDisable = false;
    }

    dumpToLog () {
        // TODO: Fix hlog usage - $log.info( 'sampleMethodToSampleSizeDomain ', AP.get( this ) );
    }
}