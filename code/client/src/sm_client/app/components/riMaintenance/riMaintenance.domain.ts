// LINT_TAG 41E818E12242CDCFA36BA555EA8650C72B617EE90C9426826F82B63059465E1E
'use strict';
import { AnyForUntypedForms } from '@angular/forms';
import $log from 'hlog';
import lodash from 'lodash';
import { EventQueueService } from '../../appEvent/event.queue.service';
import { SerialNumberRangeRequestDTO } from '../../common/dataservice/dto/serialNumberRangeRequestDTO.model';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { CommodityFindFormComponent } from '../common/findFormAngular/commodityFindForm/commodityFindForm.component';
import { CustomerFindFormComponent } from '../common/findFormAngular/customerFindForm/customerFindForm.component';
import { ManufacturerFindFormComponent } from '../common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component';
import { PartFamilyFindFormComponent } from '../common/findFormAngular/partFamilyFindForm/partFamilyFindForm.component';
import { PartGroupFindFormComponent } from '../common/findFormAngular/partGroupFindForm/partGroupFindForm.component';
import { PartNumberFindFormComponent } from '../common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { SupplierFindFormComponent } from '../common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { WarehouseFindFormComponent } from '../common/findFormAngular/warehouseFindForm/warehouseFindForm.component';
import { ByPartNumber } from '../supplierManagement/viewMonthlyResults/byPartNumber/byPartNumber.component';
import { GridComponent } from '../tipBasicComponents/grid/grid.component';
import { TipGridDataSource } from '../tipBasicComponents/grid/gridDataSource.util';
import { ElementRef, Injectable } from '@angular/core';
import { TipAttachmentBarComponent } from '../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { ReceivingInspectionRecordDTO } from '../../common/dataservice/dto/receivingInspectionRecordDTO.model';
import { RiTransact } from '../../common/dataservice/domain/riTransact.model';
import { RIIdentificationRecordDTO } from '../../common/dataservice/dto/rIIdentificationRecordDTO.model';
import { SrReceiver } from '../../common/dataservice/domain/srReceiver.model';
import { CommCodeClauseCodeRelationDTO } from '../../common/dataservice/dto/commCodeClauseCodeRelationDTO.model';
import { RICriteriaRecordDTO } from '../../common/dataservice/dto/rICriteriaRecordDTO.model';
export type RiMaintenanceDomainEventTypes = "UPDATE_LANG" | "RI_MAINTENANCE_RECORD_CHANGED" | "CANCEL_RI_MAINTENANCE_CHANGES" | "RI_MAINTENANCE_RECORD_DELETED" | "RI_MAINTENANCE_INITIALIZE_LAYOUT"
                                              |"RELOAD_CRITERIA_TAB" | "RI_MAINTENANCE_RECORD_CHANGED";
// export interface CreateTcModalRecord extends RIIdentificationRecordDTO, trace = {
    
// } ; 
// export interface trace {
//     serialFromHos?:    boolean,
//     lotFromHost?:       boolean,
//     dateFromHost?:      boolean,
//     heatFromHost?:      boolean,
//     traceFromHost?:     boolean,
//     systemLotFromHost?: boolean
// }
            
           


@Injectable({
    providedIn: "root"
})

export class RiMaintenanceDomain extends EventQueueService<RiMaintenanceDomainEventTypes, any> implements DomainInterface{
    gridDataSource: TipGridDataSource<any>;
    isScreenReadOnly: boolean;
    riSetup:any;
    riPwAdmin:any;
    focusId:string;
    savedDataConfirmMsgs:Array<string>[];;
    allowViewEditInspections:boolean;
    gridSettings:any;
    queryCheckBoxData:any;
    recordIsEdited:boolean;
    subrecordIsEdited:boolean;
    currentRIIndex:number;
    firstRILoad: boolean;
    isIdentificationTabEdited:boolean;
    isTraceableCodesTabEdited:boolean;
    isDateDetailTabEdtied:boolean;
    displayLabelID:any;
    suffixFocusId:string;
    uiLayout:any;
    isDateDetailTabEdited:boolean;
    initiationCriteria:boolean;
    previewCriteria:boolean;
    firstRICriteriaLoad:boolean;
    riMaintenanceListData:ReceivingInspectionRecordDTO[];
    currentRiMaintenanceGridResults:ReceivingInspectionRecordDTO[];
    currentSelectedRI:ReceivingInspectionRecordDTO;
    RIIdentDeliveryDateDetailListData:any;
    riIdentRec:any;
    //modifiedRiIdentRec:RIIdentificationRecordDTO;
    modifiedRiIdentRec:any;
    drawRedBorderRiIdent:any;
    actualCriteriaGridData:RICriteriaRecordDTO[];
    RICriteriaListData:RICriteriaRecordDTO[];
    currentRICriteriaGridResults:any;
    currentSelectedRICriteria:any;
    currentRICriteriaIndex:number;
    currentRINonTraceableResultResults:any;
    currentRINonTraceableResultRecord:any;
    RINonTraceableResultData:any;
    currentRINonTraceableResultIndex:number;
    firstRINonTraceableResultLoad:boolean;
    currentRITraceableResultResults:any;
    currentRITraceableResultRecord:any;
    RITraceableResultData:any;
    firstRITraceableResultLoad:boolean;
    currentRITraceableResultIndex:number;
    allAttachmentBarSettings:any;
    riCommentOld:any;
    initiationData:any;
    recordNew:boolean;
    isFieldsReadOnly:boolean;
    startMs:any;
    dataGrid: GridComponent;
    riMaintenanceListGridDataSource: TipGridDataSource<ReceivingInspectionRecordDTO>;
    riMaintenanceDateDetailDataSource:TipGridDataSource<any>;
    userData: any;
    keyDataGrid: GridComponent;
    RIPurchasingDetailsGrid: GridComponent;
    riconfirmmodal: ElementRef;
    riinspwarningmodal: ElementRef;
    previewCriteriamodal: ElementRef;
    modifyKeyDataModal: ElementRef;
    purchasingDetails: ElementRef;
    poLineTextAttachment: TipAttachmentBarComponent;
    poLineTextHtmlEditorComponent: DxHtmlEditorComponent;
    poLineHeaderTextAttachment: TipAttachmentBarComponent;
    poLineHeaderTextHtmlEditorComponent: DxHtmlEditorComponent;
    clauseIdNotesTextAttachment: TipAttachmentBarComponent;
    clauseIdNotesTextHtmlEditorComponent: DxHtmlEditorComponent;
    warehouseFindForm = new LazyLoadedChildHelper<WarehouseFindFormComponent>();
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    commodityFindForm = new LazyLoadedChildHelper<CommodityFindFormComponent>();
    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    manufacturerFindForm = new LazyLoadedChildHelper<ManufacturerFindFormComponent>();
    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    partFamilyFindForm = new LazyLoadedChildHelper<PartFamilyFindFormComponent>();
    partGroupFindForm = new LazyLoadedChildHelper<PartGroupFindFormComponent>();
    //keyDataManufacturerFindForm = new LazyLoadedChildHelper<KeyDataManu>();
    //DateDetails
    riMaintenanceDateDetailListData: SrReceiver[];
    currentDateDetailGridResults:SrReceiver[];
    currentSelectedDateDetail: SrReceiver;
    currentDateDetailIndex: number;
    allAttachmentBarComponent: TipAttachmentBarComponent[];

    //Clause Code
    currentClauseCodeIndex:number;
    currentSelectedClauseCode:CommCodeClauseCodeRelationDTO;
    riMaintenanceClauseCodeListData:CommCodeClauseCodeRelationDTO[];
    currentClauseCodeGridResults:CommCodeClauseCodeRelationDTO[];

    //Traceable Code
    currentSelectedTraceableCode:RiTransact;
    currentTraceableCodesGridResults:RiTransact[];
    riMaintenanceTraceableCodesListData:RiTransact[];
    currentTraceableCodesIndex : number;
    constructor() {
        super();
        this.isScreenReadOnly = true;
        this.riSetup = {};
        this.riPwAdmin = {};
        this.allowViewEditInspections = false;
        this.gridSettings = {};

        // Query Check boxes
        this.queryCheckBoxData = {};
        this.clearQueryCheckBoxData();
        this.allAttachmentBarComponent =[];

        this.clear();
    }

    onBusinessUnitUpdated(userData: any): void {
        this.setUserData(userData)
    }

    setUserData(userData: any): void {
        this.userData = userData;
    }

    shouldClear(userData: any): boolean {
        return (userData && this.userData && this.userData.businessUnit !== userData.businessUnit)
    }

    clear() {
        // General
        this.recordIsEdited = false;
        this.subrecordIsEdited = false;

        // List Tab
        this.riMaintenanceListData = [];
        this.currentRiMaintenanceGridResults = [];
        this.currentRIIndex = -1;
        this.firstRILoad = true;
        this.currentSelectedRI = {};
        this.gridSettings = {};

        // Identification tab
        this.RIIdentDeliveryDateDetailListData = [];
        this.riIdentRec = {};
        this.modifiedRiIdentRec = {
            "riRecord": {},
            "trace":{}
        };
        this.isIdentificationTabEdited = false;
        this.isDateDetailTabEdtied = false;
        this.isTraceableCodesTabEdited = false;
        this.drawRedBorderRiIdent = {};
        this.displayLabelID = {
            "supplier":            'SUPPLIER',
            "siteCode":            'SITE_CODE',
            "manufacturer":        'MANUFACTURER',
            "location":            'LOCATION_CODE',
            "factoryCode":         'FACTORY_CODE',
            "programCode":         'PROGRAM_CODE',
            "wdsProject":          'PROJECT',
            "contract":            'CONTRACT',
            "poNumber":            'PO_NUMBER',
            "partFamily":          'PART_FAMILY',
            "partRevision":        'PART_REVISION',
            "lotResult":           'INSPECTORS_REMARKS',
            "warehouse":           'WAREHOUSE',
            "partCriticalityCode": 'PART_CRITICALITY_CODE',
            "partGroup":           'PART_GROUP',
        };
        this.savedDataConfirmMsgs = [];
        this.suffixFocusId = '';
        this.uiLayout = {
            "typeRev": 0 // Default for new configuration
        };

        // Criteria Tab
        this.actualCriteriaGridData = [];
        this.RICriteriaListData = [];
        this.currentSelectedRICriteria = {};
        this.currentRICriteriaGridResults = [];
        this.firstRICriteriaLoad = false;
        this.currentRICriteriaIndex = 0;
        this.previewCriteria = false;
        this.initiationCriteria = false;

        // non-traceable Result
        this.RINonTraceableResultData = [];
        this.currentRINonTraceableResultRecord = {};
        this.currentRINonTraceableResultResults = [];
        this.firstRINonTraceableResultLoad = false;
        this.currentRINonTraceableResultIndex = 0;

        // Traceable Result
        this.RITraceableResultData = [];
        this.currentRITraceableResultRecord = {};
        this.currentRITraceableResultResults = [];
        this.firstRITraceableResultLoad = false;
        this.currentRITraceableResultIndex = 0;

        // Initiation Modal
        this.initiationData = {};

        this.riCommentOld = null;
        this.isFieldsReadOnly = true;
        this.recordNew = false;

        this.allAttachmentBarSettings = [];
    }

    clearQueryCheckBoxData() {
        this.queryCheckBoxData.waitingInspection = true;
        this.queryCheckBoxData.startedInspection = false;
        this.queryCheckBoxData.completedInspection = false;
        this.queryCheckBoxData.waitingSourceInspection = false;
        this.queryCheckBoxData.startedSourceInspection = false;
        this.queryCheckBoxData.completedSourceInspection = false;
        this.queryCheckBoxData.skippable = undefined;
    }

    clearTabs() {
        this.isIdentificationTabEdited = false;
        this.isDateDetailTabEdited = false;
        this.isTraceableCodesTabEdited = false;
        this.recordIsEdited = false;
        this.recordNew = false;
        this.drawRedBorderRiIdent = {};
        this.savedDataConfirmMsgs = [];
        this.modifiedRiIdentRec = lodash.cloneDeep(this.riIdentRec);
    }

    clearCriteriaTab() {
        this.RICriteriaListData = lodash.cloneDeep(this.actualCriteriaGridData);
    }

    cancelChanges() {
        this.clearTabs();
    }

    checkEditStatusForAllTab() {
        return this.isIdentificationTabEdited || this.isDateDetailTabEdited;
    }

    setRiSetup(riSetup) {
        this.riSetup = riSetup;
    }

    setRiPwAdmin(riPwAdmin) {
        this.riPwAdmin = riPwAdmin;
        this.allowViewEditInspections = riPwAdmin.allowViewEditInspections == 'T' ? true : false;
    }

    getFlagChange() {
        return this.recordIsEdited;
    }

    setFlagChange(value) {
        this.recordIsEdited = value;
    }

    objectIsEmpty(obj) {
        return (!obj || Object.keys(obj).length <= 0);
    }

    isRecordInactive() {
        return this.objectIsEmpty(this.currentSelectedRI) || this.currentSelectedRI.rStatus == "I";
    }


    // Ri Maintenance List Grid Datasource functions start

    createMapSource() {
        this.riMaintenanceListGridDataSource.refreshMapSource();
    }

    getOriginalGridData() {
        return this.riMaintenanceListData;
    }

    getCurrentGridResults() {
        return this.currentRiMaintenanceGridResults;
    }

    getCurrentSelectedRecord() {
        return this.currentSelectedRI;
    }

    getCurrentRecordIndex() {
        return this.currentRIIndex;
    }

    getGridSetting() {
        return this.gridSettings;
    }

    setOriginalGridData(originalGridData: any[]) {
        this.riMaintenanceListData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: any[]) {
        this.currentRiMaintenanceGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: any) {
        this.currentSelectedRI = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRIIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }

    getOriginalClauseCodeGridData(){
        return this.riMaintenanceClauseCodeListData;
    }

    getCurrentClauseCodeGridResults(){
        return this.currentClauseCodeGridResults
    }

    getCurrentClauseCodeRecord(){
       return  this.currentSelectedClauseCode;
    }

    getCurrentClauseCodeRecordIndex(){
        return this.currentClauseCodeIndex;
    }
    setCurrentClauseCodeGridResults(data){
        this.currentClauseCodeGridResults = data;
    }
    setCurrentClauseCodeRecord(data){
        this.currentSelectedClauseCode = data;
    }
    setCurrentClauseCodeRecordIndex(data){
        this.currentClauseCodeIndex= data
    }
    getOriginalDateDetailGridData(){
        return this.riMaintenanceDateDetailListData;
    }
    getCurrentGridDateDetailResults(){
        return this.currentDateDetailGridResults;
    }
    getCurrentDateDetailSelectedRecord(){
        return this.currentSelectedDateDetail; 
    }
    getCurrentDateDetailRecordIndex(){
        return this.currentDateDetailIndex;
    }
    setCurrentDateDetailGridResults(data){
        this.currentDateDetailGridResults= data;
    }
    setCurrentDateDetailSelectedRecord(data){
        this.currentSelectedDateDetail= data;
    }
    setCurrentDateDetailRecordIndex(index){
        this.currentDateDetailIndex = index;
    }

    getOriginalTraceableGridData(){
        return this.riMaintenanceTraceableCodesListData;
    }

    getCurrentTraceableGridResults(){
        return this.currentTraceableCodesGridResults;
    }

    getCurrentTraceableRecord(){
         return   this.currentSelectedTraceableCode;
    }
    getCurrentTraceableRecordIndex(){
        return this.currentTraceableCodesIndex;
    }
    setCurrentTraceableGridResults(data: RiTransact[]){
        this.currentTraceableCodesGridResults=data;
    }
    setCurrentTraceableRecord(data: RiTransact){
        this.currentSelectedTraceableCode=data;
    }
    setCurrentTraceableRecordIndex(index){
        this.currentTraceableCodesIndex= index;
    }
    // Ri Maintenance List Grid Datasource functions end

}
