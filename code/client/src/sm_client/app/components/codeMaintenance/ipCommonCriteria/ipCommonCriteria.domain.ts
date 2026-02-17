import { Injectable, signal } from "@angular/core";
import { IpCommCrit } from "src/sm_client/app/common/dataservice/domain/ipCommCrit.model";
import { IpCritRequiredTools } from "src/sm_client/app/common/dataservice/domain/ipCritRequiredTools.model";
import { IpSetup } from "src/sm_client/app/common/dataservice/domain/ipSetup.model";
import { CustomElementDTO } from "src/sm_client/app/common/dataservice/dto/customElementDTO.model";
import { IpCommCritWithText } from "src/sm_client/app/common/dataservice/dto/ipCommCritWithText.model";
import { EventQueueService } from "../../../appEvent/event.queue.service";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { DomainInterface } from "../../../interfaces/domain.interface";

export type IpCommonCriteriaDomainEventType = "CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED" 
                                              | "UPDATE_DOMAIN_OBJ"
                                              | "CREATE_NEW_CRIT" ;

type modifiedType = "critDate" | "dateApproved" | "dateCompleted"
export interface IpCommCritMod extends Omit<IpCommCrit, modifiedType>, Omit<IpCommCritWithText, modifiedType> {

    critDate?: string | Date;
    dateApproved?: string | Date;
    dateCompleted?: string | Date;
    isInstTextRevised?: string;
    isReviewTextRevised?: string;
}

export interface CustomElementDTOExt extends CustomElementDTO {
    moduleName?: string,
    loginId?: string,
    isVisible?: boolean,
    canDelete?: boolean
}
@Injectable({
    providedIn: 'root'
})                                            
export class IpCommonCriteriaDomain extends EventQueueService<IpCommonCriteriaDomainEventType, any> implements DomainInterface {

    // UI State Flags (signals)
    readonly newQueryExecuted = signal<boolean>(false);
    readonly createNewDisable = signal<boolean>(false);
    readonly deleteDisable = signal<boolean>(false);
    readonly saveDataDisable = signal<boolean>(false);
    readonly recordCreationInProcess = signal<boolean>(false);
    readonly doCreateNew = signal<boolean>(false);
    readonly isReactivating = signal<boolean>(false);
    readonly usingChildren = signal<boolean>(false);

    // Grid and Record Management (signals)
    readonly mapSource = signal<any[]>([]);
    readonly criteriaGridData = signal<IpCommCritMod[]>([]);
    readonly selectedListRow = signal<IpCommCritMod>({});
    readonly currentCritRecordIndex = signal<number>(0);
    readonly currentRecordIndex = signal<number>(0);
    readonly currentGridResults = signal<IpCommCritMod[]>([]);
    readonly headerData = signal<headerType>({});
    readonly modifiedCritRecord = signal<IpCommCritWithText>({});

    // Query Management (signal)
    readonly query = signal<queryType>({
        critCode: null,
        skillLevel: null,
        defectLocation: null,
        referenceLocation: null,
        critDate: null,
        whoModified: null,
        critStatus: null,
        revisionRequired: undefined,
        active: false
    });

    // Custom Data and Tools (signals)
    readonly segmentRecord = signal<CustomElementDTOExt>({});
    readonly customDataEdited = signal<boolean>(false);
    readonly requiredToolsList = signal<IpCritRequiredTools[]>([]);
    readonly requiredToolChanged = signal<boolean>(false);
    readonly userAcceptedWarnings = signal<string[]>([]);
    readonly savedDataWarningMsgs = signal<any[]>([]);

    // Attachment Bars (signals)
    readonly allAttachmentBarComponents = signal<TipAttachmentBarComponent[]>([]);
    readonly allAttachmentBarSettings = signal<TipAttachmentSettings[]>([]);
    readonly instructionAttachmentBar = signal<TipAttachmentBarComponent>(null);
    readonly dmTemplateAttachmentBar = signal<TipAttachmentBarComponent>(null);

    // Non-reactive configuration properties (keep as regular properties)
    ipSetup: IpSetup;
    locus: string;
    focusId: string;
    businessUnit: string;
    buIndependent: boolean;
    accessType: string;
    test: string;
    gridSettings: any;

    constructor() {
        super();
        this.activate();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    isBuIndependent() {
        return this.buIndependent;
    }

    activate() {
        // UI State Flags
        this.newQueryExecuted.set(false);
        this.createNewDisable.set(false);
        this.deleteDisable.set(false);
        this.saveDataDisable.set(false);
        this.recordCreationInProcess.set(false);
        this.doCreateNew.set(false);
        this.isReactivating.set(false);
        this.usingChildren.set(false);

        // Grid and Record Management
        this.mapSource.set([]);
        this.criteriaGridData.set([]);
        this.selectedListRow.set({});
        this.currentCritRecordIndex.set(0);
        this.currentRecordIndex.set(0);
        this.currentGridResults.set([]);
        this.headerData.set({});
        this.modifiedCritRecord.set({});

        // Query Management
        this.query.set({
            critCode: null,
            skillLevel: null,
            defectLocation: null,
            referenceLocation: null,
            critDate: null,
            whoModified: null,
            critStatus: null,
            revisionRequired: undefined,
            active: false
        });

        // Custom Data and Tools
        this.segmentRecord.set({});
        this.customDataEdited.set(false);
        this.requiredToolsList.set([]);
        this.requiredToolChanged.set(false);
        this.userAcceptedWarnings.set([]);
        this.savedDataWarningMsgs.set([]);

        // Attachment Bars
        this.allAttachmentBarComponents.set([]);
        this.allAttachmentBarSettings.set([]);
        this.instructionAttachmentBar.set(null);
        this.dmTemplateAttachmentBar.set(null);

        // Non-reactive configuration
        this.ipSetup = {};
        this.locus = 'IP';
    }

    clear () {}

    clearList() {
        this.mapSource.set([]);
        this.criteriaGridData.set([]);
        this.selectedListRow.set({});
        this.currentCritRecordIndex.set(0);
        this.currentRecordIndex.set(0);
        this.currentGridResults.set([]);
        this.headerData.set({});
        this.segmentRecord.set({});
        this.customDataEdited.set(false);
        this.allAttachmentBarComponents.set([]);
        this.allAttachmentBarSettings.set([]);
        this.usingChildren.set(false);
    }
    
    // ========== Getter/Setter Methods for Signal Properties ==========

    // UI State Flags
    getNewQueryExecuted(): boolean {
        return this.newQueryExecuted();
    }

    setNewQueryExecuted(value: boolean): void {
        this.newQueryExecuted.set(value);
    }

    getCreateNewDisable(): boolean {
        return this.createNewDisable();
    }

    setCreateNewDisable(value: boolean): void {
        this.createNewDisable.set(value);
    }

    getDeleteDisable(): boolean {
        return this.deleteDisable();
    }

    setDeleteDisable(value: boolean): void {
        this.deleteDisable.set(value);
    }

    getSaveDataDisable(): boolean {
        return this.saveDataDisable();
    }

    setSaveDataDisable(value: boolean): void {
        this.saveDataDisable.set(value);
    }

    getRecordCreationInProcess(): boolean {
        return this.recordCreationInProcess();
    }

    setRecordCreationInProcess(value: boolean): void {
        this.recordCreationInProcess.set(value);
    }

    getDoCreateNew(): boolean {
        return this.doCreateNew();
    }

    setDoCreateNew(value: boolean): void {
        this.doCreateNew.set(value);
    }

    getIsReactivating(): boolean {
        return this.isReactivating();
    }

    setIsReactivating(value: boolean): void {
        this.isReactivating.set(value);
    }

    getUsingChildren(): boolean {
        return this.usingChildren();
    }

    setUsingChildren(value: boolean): void {
        this.usingChildren.set(value);
    }

    // Grid and Record Management
    getMapSource(): any[] {
        return this.mapSource();
    }

    setMapSource(value: any[]): void {
        this.mapSource.set(value);
    }

    getCriteriaGridData(): IpCommCritMod[] {
        return this.criteriaGridData();
    }

    setCriteriaGridData(value: IpCommCritMod[]): void {
        this.criteriaGridData.set(value);
    }

    getOriginalGridResults(): IpCommCritMod[] {
        return this.criteriaGridData();
    }

    getSelectedListRow(): IpCommCritMod {
        return this.selectedListRow();
    }

    setSelectedListRow(selectedListRow: IpCommCritMod): void {
        this.selectedListRow.set(selectedListRow || {});
    }

    getCurrentCritRecordIndex(): number {
        return this.currentCritRecordIndex();
    }

    setCurrentCritRecordIndex(value: number): void {
        this.currentCritRecordIndex.set(value);
    }

    getSelectedRowIndex(): number {
        return this.currentCritRecordIndex();
    }

    setSelectedRowIndex(index: number): void {
        this.currentCritRecordIndex.set(index);
    }

    getCurrentRecordIndex(): number {
        return this.currentRecordIndex();
    }

    setCurrentRecordIndex(value: number): void {
        this.currentRecordIndex.set(value);
    }

    getCurrentGridResults(): IpCommCritMod[] {
        return this.currentGridResults();
    }

    setCurrentGridResults(data: IpCommCritMod[]): void {
        this.currentGridResults.set(data);
    }

    getHeaderData(): headerType {
        return this.headerData();
    }

    setHeaderData(value: headerType): void {
        this.headerData.set(value);
    }

    getModifiedCritRecord(): IpCommCritWithText {
        return this.modifiedCritRecord();
    }

    setModifiedCritRecord(value: IpCommCritWithText): void {
        this.modifiedCritRecord.set(value);
    }

    // Query Management
    getQuery(): queryType {
        return this.query();
    }

    setQuery(value: queryType): void {
        this.query.set(value);
    }

    updateQueryField(field: keyof queryType, value: any): void {
        this.query.update(q => ({...q, [field]: value}));
    }

    // Custom Data and Tools
    getSegmentRecord(): CustomElementDTOExt {
        return this.segmentRecord();
    }

    setSegmentRecord(value: CustomElementDTOExt): void {
        this.segmentRecord.set(value);
    }

    getCustomDataEdited(): boolean {
        return this.customDataEdited();
    }

    setCustomDataEdited(value: boolean): void {
        this.customDataEdited.set(value);
    }

    getRequiredToolsList(): IpCritRequiredTools[] {
        return this.requiredToolsList();
    }

    setRequiredToolsList(value: IpCritRequiredTools[]): void {
        this.requiredToolsList.set(value);
    }

    getRequiredToolChanged(): boolean {
        return this.requiredToolChanged();
    }

    setRequiredToolChanged(value: boolean): void {
        this.requiredToolChanged.set(value);
    }

    getUserAcceptedWarnings(): string[] {
        return this.userAcceptedWarnings();
    }

    setUserAcceptedWarnings(value: string[]): void {
        this.userAcceptedWarnings.set(value);
    }

    getSavedDataWarningMsgs(): any[] {
        return this.savedDataWarningMsgs();
    }

    setSavedDataWarningMsgs(value: any[]): void {
        this.savedDataWarningMsgs.set(value);
    }

    // Attachment Bars
    getAllAttachmentBarComponents(): TipAttachmentBarComponent[] {
        return this.allAttachmentBarComponents();
    }

    setAllAttachmentBarComponents(value: TipAttachmentBarComponent[]): void {
        this.allAttachmentBarComponents.set(value);
    }

    getAllAttachmentBarSettings(): TipAttachmentSettings[] {
        return this.allAttachmentBarSettings();
    }

    setAllAttachmentBarSettings(value: TipAttachmentSettings[]): void {
        this.allAttachmentBarSettings.set(value);
    }

    getInstructionAttachmentBar(): TipAttachmentBarComponent {
        return this.instructionAttachmentBar();
    }

    setInstructionAttachmentBar(value: TipAttachmentBarComponent): void {
        this.instructionAttachmentBar.set(value);
    }

    getDmTemplateAttachmentBar(): TipAttachmentBarComponent {
        return this.dmTemplateAttachmentBar();
    }

    setDmTemplateAttachmentBar(value: TipAttachmentBarComponent): void {
        this.dmTemplateAttachmentBar.set(value);
    }

    // Non-reactive configuration properties
    setGridSetting(gridSettings: any): void {
        this.gridSettings = gridSettings;
    }

    getGridSetting(): any {
        return this.gridSettings;
    }
}

type headerType = {
    critCode?: string,
    critStatus?: string,
    businessUnit?: string
}

type queryType = {
    critCode?:              string,
    skillLevel?:            string,
    defectLocation?:        string,
    referenceLocation?:     string,
    critDate?:              Date,
    whoModified?:           string,
    critStatus?:            string,
    critDesc?:              string,
    classification?:        string,
    prvntIfPriorCritIncmp?: boolean,
    approved?:              boolean,
    completed?:             boolean,
    revisionRequired?:      boolean,
    dateApproved?:          string,
    approvedBy?:            string,
    dateCompleted?:         string,
    completedBy?:           string,
    accountabilityType?:    string,
    deviceId?:              string,
    active?:                boolean

}