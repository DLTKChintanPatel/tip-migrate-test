// LINT_TAG 40557E5B27EF075DCDC833D188FFEFC266A10D2548C26826A4E43DA4C35A68D2
'use strict';
import { ElementRef, Injectable } from '@angular/core';
import $log from 'hlog';
import { EventQueueService } from '../../appEvent/event.queue.service';
import { SnPwadmin } from '../../common/dataservice/domain/snPwadmin.model';
import { LowerLevelResponseDTO } from '../../common/dataservice/dto/lowerLevelResponseDTO.model';
import { SnUpperLevelDTO } from '../../common/dataservice/dto/snUpperLevelDTO.model';
import { TraceableIndenturedListsResponseDTO } from '../../common/dataservice/dto/traceableIndenturedListsResponseDTO.model';
import { TraceableIndenturedTreeView } from '../../common/dataservice/dto/traceableIndenturedTreeView.model';
import { TraceableIndenturedViewResponseDTO } from '../../common/dataservice/dto/traceableIndenturedViewResponseDTO.model';
import { TipGridDataSource } from '../tipBasicComponents/grid/gridDataSource.util';
import { TipAttachmentBarCameraComponent } from '../tipBasicComponents/tip-attachment-bar/tip-attachment-bar-camera/tip-attachment-bar-camera.component';
import { TipAttachmentBarComponent, TipAttachmentSettings } from '../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { TipDownloadFileComponent } from '../tipBasicComponents/tip-download-file/tip-download-file.component';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { PartNumberFindFormComponent } from '../common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import {MemoResponseDTO} from "../../common/dataservice/dto/memoResponseDTO.model";
import { TcIndentureGridDTO } from './tcManageIndenture/tcManageIndenture.component';

export type TraceableConfigurationDomainEventTypes = "TRIGGER_DEVICE_APPROVAL" | "PREP_QUERYBUILDER" | "RELOAD_EVENT_HISTORY" | "RECORD_CHANGED" | "tcManageIndentureRowChange";

export interface LowerLevelResponseDTOExtended extends LowerLevelResponseDTO {
    id?:number;
    traceByModified?: any,
    validateSerialNumber?:any
}

export type TcIndentureGridDTOTypeKeys = 'useLifeLimited'|'hoursLifeLimited';

export interface ExtendedTcIndentureGrid extends Omit<TcIndentureGridDTO, TcIndentureGridDTOTypeKeys>  {
    'hoursLifeLimited'?: boolean | string;
    'useLifeLimited'?: boolean | string;
    backgroundColor?: string; // row background color of conditional formatting
    textColor?: string; // text color of conditional formatting
    cellToColorMap?: Map<string, string>; // cell color should be set here
}
@Injectable({
    providedIn: 'root'
  })
export class TraceableConfigurationDomain extends EventQueueService<TraceableConfigurationDomainEventTypes, any>  implements DomainInterface {
    memoMap: any;
    viewOnly: boolean;
    menuAccessKey: string;
    manageIndenturedListsData: TraceableIndenturedListsResponseDTO;
    isConfigUpdating: boolean;
    manageIndenturedMemoText: MemoResponseDTO;
    fullView: boolean;
    showTraceCodes: boolean;
    partNumberList: any[];
    snPwadmin: SnPwadmin;
    partList: any[];
    tcLowerLevelListGridDataSource: TipGridDataSource<LowerLevelResponseDTOExtended>;
    snUpperLevel: SnUpperLevelDTO;
    lockedSn: number;
    currentGridResults: SnUpperLevelDTO[];
    currentRowIndex: number;
    tcSelectedRow: SnUpperLevelDTO = {
        "deviceApproved": ""
    };
    isRowUpdated: boolean;
    navigatingFromTcCompletionApprovalModal: boolean;
    snUpperLevelFromModal: any;
    allSelectedListRows: any[];
    tcListLoadedFromSFE: boolean;
    listRefreshForDetail: boolean;
    allAttachmentBarComponent: TipAttachmentBarComponent;
    allAttachmentBarSettings: TipAttachmentSettings[];
    showEventIntervalSegments: boolean;
    businessUnit: string;
    userData: any;
    isShopFloorTc: boolean;
    reportTypeList: any[];
    snSetup: any = {
        "snsetupSn": 0
    };
    externalDomain: any;
    sfeClockState: any;
    test: any;
    gtLocationList: any;
    currentRecordIndex: number;
    tcList: SnUpperLevelDTO[] = [];
    accessType: string;
    tcCompletionApprovalGridData: any[];
    traceableConfigList: any[];
    lastQuery: any;
    gridSettings: any;
    qfQuery: any;
    tipDownloadFileComponent: TipDownloadFileComponent;
    tcDetailListForUpperLevel: any;
    deviceApprovalForCompletion: boolean;
    isNewRow: boolean;
    upperLevelComments: string;
    lowerLevelComments: string;
    stateToReturn: string;
    finishedDeviceApproval: boolean;
    lowerLevelCustomElementIds: any;
    lockedByOther: any;
    manageIndenturedList: TraceableIndenturedViewResponseDTO;
    attemptedUpperLevels: any;
    upperLevelsToApprove: any;
    recordLockStatusMessage: string;
    upperLevelCustomElementIds: any;
    uiLayout: any;
    currentLowerRecord: LowerLevelResponseDTOExtended;
    currentLowerIndex: number;
    lowerGridResults: LowerLevelResponseDTOExtended[];
    tcLowerLevelList: LowerLevelResponseDTOExtended[];
    tcLowerLevelListCopy: LowerLevelResponseDTOExtended[];
    allAttachmentBarComponents: TipAttachmentBarComponent[];

    massEntryLowerLevelList: any[];
    massEntrylowerGridResults: any[];
    massEntrycurrentLowerRecord: any;
    massEntrycurrentLowerIndex: number;
    processReport: ElementRef;
    continueMessageTcDetail: ElementRef;
    shelfLifeUpdateModal: ElementRef;
    stockRoomLocation: ElementRef;
    manageIndenturedSelectedRow: TraceableIndenturedTreeView;
    prevComboFilterAppliedOnLowerLevelGrid: boolean;



    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    constructor () {
        super();
        this.menuAccessKey = 'SNfrmSnConfiguration5';
        this.clear();
    }
    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }
    shouldClear(userData: any): boolean {
        return (userData && this.userData && this.userData.businessUnit !== userData.businessUnit)
    }


    clear () {
        this.memoMap = new Map();
        this.fullView = true;
        this.showTraceCodes = true;
        this.partNumberList = [];
        this.snPwadmin = null;
        this.partList = [];
        this.snUpperLevel = {};
        this.lockedSn = 0;
        this.currentGridResults = [];
        this.currentRowIndex = 0;
        this.tcSelectedRow = {};
        this.isRowUpdated = false;
        this.navigatingFromTcCompletionApprovalModal = false;
        this.snUpperLevelFromModal = {};
        this.allSelectedListRows = [];
        this.tcListLoadedFromSFE = false;
        this.listRefreshForDetail = false;
        this.allAttachmentBarSettings = [];
        this.showEventIntervalSegments = false;
        this.manageIndenturedSelectedRow = {};
        this.allAttachmentBarComponents = [];
        this.prevComboFilterAppliedOnLowerLevelGrid = false;
    }

    getOriginalTcListGridResults(){
        return this.tcList;
    }

    getCurrentTcListGridResults(){
        return this.currentGridResults;
    }

    getSelectedListRow(){
        return this.tcSelectedRow;
    }

    getSelectedRowIndex(){
        return this.currentRecordIndex;
    }

    setCurrentTcListGridResults(data){
        this.currentGridResults = data;
    }

    setSelectedListRow(data){
        this.tcSelectedRow = data;
    }

    setSelectedRowIndex(index) {
        this.currentRecordIndex = index;
    }

    getLowerLevelOriginalGridData(){
        return this.tcLowerLevelList;
    }

    getLowerLevelCurrentGridResults(){
        return this.lowerGridResults;
    }

    getLowerLevelCurrentRecordIndex(){
        return this.currentLowerIndex;
    }

    getLowerLevelCurrentSelectedRecord(){
        return  this.currentLowerRecord;
    }

    setLowerLevelCurrentGridResults(data){
         this.lowerGridResults = data;
    }
    setLowerLevelCurrentSelectedRecord(data){
        this.currentLowerRecord = data;
    }

    setLowerLevelCurrentRecordIndex(index: number){
        this.currentLowerIndex = index;
    }

    getMenuAccessKey() {
        return this.menuAccessKey;
    }

    setViewOnly(viewOnly: boolean) {
        this.viewOnly = viewOnly;
    }

    getOriginalMassEntryListGridResults(){
        return this.massEntryLowerLevelList;
    }
    getCurrentMassEntryListGridResults(){
        return this.massEntrylowerGridResults;
    }

    getSelectedMassEntryListRow(){
        return this.massEntrycurrentLowerRecord;
    }

    getSelectedMassEntryRowIndex(){
        return  this.massEntrycurrentLowerIndex;
    }

    setCurrentMassEntryListGridResults(data){
        this.massEntrylowerGridResults=data;
    }

    setSelectedMassEntryListRow(data){
        this.massEntrycurrentLowerRecord= data;
    }

    setSelectedMassEntryRowIndex(data){
        this.massEntrycurrentLowerIndex= data;
    }

    getGridSetting() {
        return this.gridSettings;
    }

    setGridSetting(gridSetting: any) {
        this.gridSettings = gridSetting;
    }
}
