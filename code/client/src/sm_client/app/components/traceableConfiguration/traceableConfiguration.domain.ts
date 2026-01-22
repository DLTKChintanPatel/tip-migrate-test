'use strict';
import { ElementRef, Injectable, signal } from '@angular/core';
import { EventQueueService } from '../../appEvent/event.queue.service';
import { SnPwadmin } from 'src/sm_client/app/common/dataservice/domain/snPwadmin.model';
import { SnUpperLevelDTO } from 'src/sm_client/app/common/dataservice/dto/snUpperLevelDTO.model';
import { TraceableIndenturedListsResponseDTO } from 'src/sm_client/app/common/dataservice/dto/traceableIndenturedListsResponseDTO.model';
import { TraceableIndenturedTreeView } from 'src/sm_client/app/common/dataservice/dto/traceableIndenturedTreeView.model';
import { TraceableIndenturedViewResponseDTO } from 'src/sm_client/app/common/dataservice/dto/traceableIndenturedViewResponseDTO.model';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { PartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import {MemoResponseDTO} from "src/sm_client/app/common/dataservice/dto/memoResponseDTO.model";
import { TcIndentureGridDTO } from './tcManageIndenture/tcManageIndenture.component';
import { TcLowerLevel } from '../shopFloorExecution/shopFloorExecution.types';
import { TcGetResponseDTO } from 'src/sm_client/app/common/dataservice/dto/tcGetResponseDTO.model';
import { SnSetupDTO } from 'src/sm_client/app/common/dataservice/dto/snSetupDTO.model';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { DomainInterface } from "../../interfaces/domain.interface";

export type TraceableConfigurationDomainEventTypes = "TRIGGER_DEVICE_APPROVAL" | "PREP_QUERYBUILDER" | "RELOAD_EVENT_HISTORY" | "RECORD_CHANGED" | "tcManageIndentureRowChange";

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

    // UI state - converted to signals
    fullView = signal<boolean>(true);
    showTraceCodes = signal<boolean>(true);
    showEventIntervalSegments = signal<boolean>(false);
    isShopFloorTc = signal<boolean>(false);
    lockedByOther = signal<any>(null);

    partNumberList: any[];

    // DTOs - kept as properties
    snPwadmin: SnPwadmin;
    snUpperLevel: SnUpperLevelDTO;
    tcSelectedRow: SnUpperLevelDTO = {
        "deviceApproved": ""
    };
    snSetup: SnSetupDTO = {
        "snsetupSn": 0
    };

    // Arrays used in templates - converted to signals
    partList = signal<any[]>([]);
    reportTypeList = signal<any[]>([]);
    gtLocationList = signal<any>(null);
    tcList = signal<SnUpperLevelDTO[]>([]);
    tcCompletionApprovalGridData = signal<any[]>([]);
    tcLowerLevelList = signal<TcLowerLevel[]>([]);

    tcLowerLevelListGridDataSource: TipGridDataSource<TcLowerLevel>;
    lockedSn: number;
    currentGridResults: SnUpperLevelDTO[];
    currentRowIndex: number;
    navigatingFromTcCompletionApprovalModal: boolean;
    snUpperLevelFromModal: any;
    allSelectedListRows: any[];
    tcListLoadedFromSFE: boolean;
    listRefreshForDetail: boolean;
    allAttachmentBarComponent: TipAttachmentBarComponent;
    allAttachmentBarSettings: TipAttachmentSettings[];
    businessUnit: string;
    userData: any;
    externalDomain: any;
    sfeClockState: any;
    test: any;
    currentRecordIndex: number;
    accessType: string;
    traceableConfigList: any[];
    lastQuery: any;
    listGridSettings: any;
    detailGridSettings: any;
    qfQuery: any;
    tipDownloadFileComponent: TipDownloadFileComponent;
    tcDetailListForUpperLevel: TcGetResponseDTO[];
    deviceApprovalForCompletion: boolean;
    isNewRow: boolean;
    upperLevelComments: string;
    lowerLevelComments: string;
    stateToReturn: string;
    finishedDeviceApproval: boolean;
    lowerLevelCustomElementIds: number[];
    manageIndenturedList: TraceableIndenturedViewResponseDTO;
    attemptedUpperLevels: any;
    upperLevelsToApprove: any;
    recordLockStatusMessage: string;
    upperLevelCustomElementIds: any;
    uiLayout: any;
    currentLowerRecord: TcLowerLevel;
    currentLowerIndex: number;
    lowerGridResults: TcLowerLevel[];
    tcLowerLevelListCopy: TcLowerLevel[];
    allAttachmentBarComponents: TipAttachmentBarComponent[];

    massEntryLowerLevelList: any[];
    massEntrylowerGridResults: any[];
    massEntrycurrentLowerRecord: any;
    massEntrycurrentLowerIndex: number;
    processReport: ElementRef;
    shelfLifeUpdateModal: ElementRef;
    stockRoomLocation: ElementRef;
    manageIndenturedSelectedRow: TraceableIndenturedTreeView;
    prevComboFilterAppliedOnLowerLevelGrid: boolean;
    tcLowerLevelGrid: GridComponent;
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
        this.fullView.set(true);
        this.showTraceCodes.set(true);
        this.partNumberList = [];
        this.snPwadmin = null;
        this.partList.set([]);
        this.snUpperLevel = {};
        this.lockedSn = 0;
        this.currentGridResults = [];
        this.currentRowIndex = 0;
        this.tcSelectedRow = {};
        this.navigatingFromTcCompletionApprovalModal = false;
        this.snUpperLevelFromModal = {};
        this.allSelectedListRows = [];
        this.tcListLoadedFromSFE = false;
        this.listRefreshForDetail = false;
        this.allAttachmentBarSettings = [];
        this.showEventIntervalSegments.set(false);
        this.manageIndenturedSelectedRow = {};
        this.allAttachmentBarComponents = [];
        this.prevComboFilterAppliedOnLowerLevelGrid = false;
        this.tcCompletionApprovalGridData.set([]);
        this.tcList.set([]);
        this.reportTypeList.set([]);
        this.gtLocationList.set(null);
        this.tcLowerLevelList.set([]);
        this.isShopFloorTc.set(false);
        this.lockedByOther.set(null);
    }

    getOriginalTcListGridResults(){
        return this.tcList();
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

    getListGridSetting() {
        return this.listGridSettings;
    }

    setListGridSetting(gridSetting: any) {
        this.listGridSettings = gridSetting;
    }

    getDetailGridSetting() {
        return this.detailGridSettings;
    }

    setDetailGridSetting(gridSetting: any) {
        this.detailGridSettings = gridSetting;
    }
}
