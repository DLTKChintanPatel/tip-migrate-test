// LINT_TAG 2F6F626E3DEEC4D9931794740683B0E2B8DDD47CE9658F10F80C9051E6EF9342
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { EventQueueService } from "../../../appEvent/event.queue.service";
import { CodeMaintenanceDomainInterface } from "../../../interfaces/codeMaintenanceDomain.interface";
import {Injectable} from "@angular/core";
import {DomainEventTypes, TabInfo} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import {GridComponent} from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import {GRiPartGroupList} from "src/sm_client/app/common/dataservice/dto/GRiPartGroup.model";
import {EndUsePartModelDomainEventTypes} from "src/sm_client/app/components/codeMaintenance/endUsePartModel/endUsePartModel.domain";
import {RiPgrpToComCritDTO} from "src/sm_client/app/common/dataservice/dto/riPgrpToComCritDTO.model";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type PartGroupToCommonRelationDomainEventTypes = 'PART_GROUP_RECORD_CHANGED' | 'STATE_LOADED';

@Injectable({
    providedIn: 'root',
})
export class PartGroupToCommonRelationDomain extends EventQueueService<PartGroupToCommonRelationDomainEventTypes, any> implements DomainInterface {

    usingChildren: boolean;
    isPartGroupRelationActive: boolean;
    currentRecordIndex: number;
    currentPartGroupRecordIndex: number;
    partGroupList: GRiPartGroupList [];
    currentPartGroupData: GRiPartGroupList;
    partGroupListForUI: GRiPartGroupList [];
    dataGrid: GridComponent;
    partGroupGridState:any;
    originalGridData: GRiPartGroupList[];
    queryData: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    accessType: string;
    businessUnit: string;
    riPartGroupToCommonCritListGridData: RiPgrpToComCritDTO[];
    partGroupCritList: RiPgrpToComCritDTO[];
    currentSelectedRecord: RiPgrpToComCritDTO;
    currentPGCritIndex:number;
    partGroupToCommonRelationGridState:any;
    OriginalPartGroupList: GRiPartGroupList;
    riPartGroupListGridData: GRiPartGroupList[];
    constructor() {
        super();
        this.usingChildren = false;
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit;
    }
    shouldClear(userData: any): boolean {
        return (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit)
    }
    clear():void {
       this.partGroupList = [];
       this.currentPartGroupData = {};
       this.currentPartGroupRecordIndex = 0;
       this.partGroupListForUI = [];
       this.partGroupGridState = {};
       this.currentSelectedRecord= {};
       this.currentPGCritIndex = 0;
    }

    dumpToLog () {
       // $log.info( 'riPartGroupToCommonRelationDomain', AP.get( this ) );
    }

    setPartGroupList(data) :void{
        this.partGroupList = data;
    }

    getPartGroupList() : GRiPartGroupList []{
        return this.partGroupList;
    }

    getCurrentPartGroupData() : GRiPartGroupList{
        return this.currentPartGroupData;
    }

    setCurrentPartGroupData(data):void {
        this.currentRecordIndex = this.partGroupListForUI.findIndex(audit => audit.partGroup === data.partGroup);
        this.currentPartGroupData = data;
    }
    getCurrentRecordIndex():number{
        return  this.currentRecordIndex;
    }
    setCurrentRecordIndex(index:number):void{
        this.currentRecordIndex = index;
    }
    getPartGroupListForUI() : GRiPartGroupList []{
        return this.partGroupListForUI;
    }
    getOriginalPartGroupData(){
        return this.riPartGroupListGridData;
    }

    setPartGroupListForUI(data) :void{
        this.partGroupListForUI = data;
    }

    getPartGroupCritList() : RiPgrpToComCritDTO[]{
        return this.partGroupCritList;
    }
    setPartGroupCritList(data):void{
        this.partGroupCritList = data;
    }

    getPartGroupCritOriginalGridData(): RiPgrpToComCritDTO[]{
        return this.riPartGroupToCommonCritListGridData;
    }
    setPartGroupCritOriginalGridData(data) : void{
        this.riPartGroupToCommonCritListGridData = data;
    }
    getCurrentPGCritData() : RiPgrpToComCritDTO{
        return  this.currentSelectedRecord;
    }
    setCurrentPGCritData(data) : void {
        this.currentSelectedRecord = data;
    }
    getCurrentPGCritIndex():number{
        return this.currentPGCritIndex;
    }
    setCurrentPGCritIndex(index:number):void{
        this.currentPGCritIndex = index;
    }

    clearPartGroupToCommCritDomain():void {
        this.partGroupList = [];
        this.currentPartGroupData = {};
        this.currentPartGroupRecordIndex = 0;
        this.partGroupListForUI = [];
        this.partGroupGridState = {};
        this.currentSelectedRecord = {};
    }

}

