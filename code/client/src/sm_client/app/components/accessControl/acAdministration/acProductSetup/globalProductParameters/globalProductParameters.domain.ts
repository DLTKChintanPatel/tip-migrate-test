import {Injectable, signal} from "@angular/core";
import {EventQueueService} from "../../../../../appEvent/event.queue.service";
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {TabInfo} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import {
    TipAttachmentBarComponent,
} from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import {GSetupDTO} from "src/sm_client/app/common/dataservice/dto/gSetupDTO.model";
import * as lodash from 'lodash';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";
import { DelaStateService } from "src/sm_client/app/components/common/delaAssistant/delaState.service";

export type GlobalProductParametersDomainEventTypes = 'HISTORY_RECORD_CHANGED'
    | 'RESET_COMMENT_ATTACHMENT'
    | 'RECORD_SAVED';

@Injectable({
    providedIn: 'root',
})
export class GlobalProductParametersDomain extends EventQueueService<GlobalProductParametersDomainEventTypes, any> implements DomainInterface {
    currentRecordIndex: number;
    currentGridResults: (GSetupDTO) [];
    recordEdited: boolean;
    currentSelectedRecord: GSetupDTO;
    currentSelectedRecordOriginal: GSetupDTO;
    lastSelectedRecord: GSetupDTO;
    originalGridData: (GSetupDTO) [];
    newRecord: boolean;
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;

    allAttachmentBarComponents: TipAttachmentBarComponent[] = [];
    readonly refreshDataSource = signal<number>(0);

    accessType: string;
    saveDataDisable: boolean;
    historyVisible: boolean;
    latestGsetupSn?: number;
    originalIndexingOptionFromDB?: string; // Track original value from DB before defaults
    validateDelaSetup: (() => boolean) | null = null;
    validateDelaSetupForEnable: (() => boolean) | null = null;
    resetDelaValidation: (() => void) | null = null;
    onCancelRecord: (() => void) | null = null;

    constructor(private delaStateService: DelaStateService) {
        super();
        this.menuAccessKey = 'ACfrmGSetup332';
        this.tabInfoList = this.getCustomTabInfoList();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    createRecord() : void {
        this.recordEdited = true;
        this.newRecord = true;
        this.saveDataDisable = false;
    }

    recordIsEdited() : void {
        this.recordEdited = true;
        this.saveDataDisable = false;
    }

    saveCancel() : void {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    setCurrentSelected(record) : void {
        this.currentSelectedRecord = record;
        this.currentSelectedRecord.clientModuleList.sort((a, b) => a.name.localeCompare(b.name));
        this.currentSelectedRecordOriginal = lodash.cloneDeep(this.currentSelectedRecord);
    }

    getCustomTabInfoList() {
        return [
            {
                "name": "activation",
                "url": "/app/accesscontrol/globalproductparameters/globalproductparametersactivation",
                "title": "ACTIVATION"
            },
            {
                "name": "companySetup",
                "url": "/app/accesscontrol/globalproductparameters/globalproductparameterscompanysetup",
                "title": "COMPANY_SETUP"
            },
            {
                "name": "passwordRequirements",
                "url": "/app/accesscontrol/globalproductparameters/globalproductparameterspasswordrequirements",
                "title": "PASSWORD_REQUIREMENTS"
            },
            {
                "name": "dmviewerlist",
                "url": "/app/accesscontrol/globalproductparameters/globalproductparametersdmviewerlist",
                "title": "DM_VIEWER_LIST"
            },
            {
                "name": "dela",
                "url": "/app/accesscontrol/globalproductparameters/globalproductparametersdelastatus",
                "title": "Dela",
                "isVisible": this.isDelaTabVisible.bind(this)
            },
            {
                "name": "comments",
                "url": "/app/accesscontrol/globalproductparameters/globalproductparameterscomment",
                "title": "COMMENTS"
            },
            {
                "name": "history",
                "url": "/app/accesscontrol/globalproductparameters/globalproductparametershistory",
                "title": "HISTORY",
                "isVisible":this.showHistory.bind(this)
            }
        ]
    }

    showHistory() : boolean {
        return this.historyVisible;
    }

    /**
     * Visibility predicate for the DELA tab.
     *
     * Tied to install state (dela.properties → dela.enabled), not runtime state.
     * Rationale: when the admin clicks Disable on the Setup tab, the runtime
     * G_SETUP.DELA_ENABLED column flips to 0 and the chat icon hides — but the
     * tab MUST remain reachable so the admin can come back and click Enable.
     * Tying tab visibility to runtime state would strand the admin with no UI
     * path back to Enable.
     *
     * Returns false while the install state is still loading (null) to avoid a
     * brief flash where the tab appears, then vanishes once the status loads.
     */
    isDelaTabVisible() : boolean {
        return this.delaStateService.isInstalled();
    }

    clear() : void {
        this.recordEdited = false;
        this.saveDataDisable = true;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.gridSettings = {};
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = {};
        this.lastSelectedRecord = {};
        this.allAttachmentBarComponents = [];
        this.originalIndexingOptionFromDB = undefined;
    }

    getOriginalGridData() : GSetupDTO []{
        return this.originalGridData;
    }

    getCurrentGridResults() : GSetupDTO[] {
        return this.currentGridResults;
    }

    getCurrentSelectedRecord() : GSetupDTO {
        return this.currentSelectedRecord;
    }

    getCurrentRecordIndex() : number {
        return this.currentRecordIndex;
    }

    getGridSetting() {
        return this.gridSettings;
    }

    setOriginalGridData(originalGridData: GSetupDTO[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: GSetupDTO[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GSetupDTO) {
        this.currentSelectedRecord = currentSelectedRecord;
        this.currentSelectedRecord.clientModuleList.sort((a, b) => a.name.localeCompare(b.name));
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }

    isBuIndependent() {
        return this.buIndependent;
    }

    getMenuAccessKey() {
        return this.menuAccessKey;
    }

    getTabInfoList() {
        return this.tabInfoList;
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
    }

    setDataGrid(dataGrid: GridComponent) {
        this.dataGrid = dataGrid;
    }

    getDataGrid() {
        return this.dataGrid;
    }

    setViewOnly(viewOnly: boolean) {
        this.viewOnly = viewOnly;
    }

    isViewOnly() {
        return this.viewOnly;
    }

    setRecordEdited(recordEdited: boolean) {
        this.recordEdited = recordEdited;
    }

    isRecordEdited() {
        return this.recordEdited;
    }

    setNewRecord(newRecord: boolean) {
        this.newRecord = newRecord;
    }

    isNewRecord() {
        return this.newRecord;
    }
}

type ExcludeLocationType = {
    locateCode: string
}
