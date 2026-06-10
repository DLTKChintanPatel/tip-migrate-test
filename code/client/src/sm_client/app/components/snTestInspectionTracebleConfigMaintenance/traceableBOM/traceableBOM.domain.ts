import { Injectable } from "@angular/core";
import DataSource from "devextreme/data/data_source";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { SnBomLower } from "src/sm_client/app/common/dataservice/domain/snBomLower.model";
import { SnBomUpper } from "src/sm_client/app/common/dataservice/domain/snBomUpper.model";
import { SnPwadmin } from "src/sm_client/app/common/dataservice/domain/snPwadmin.model";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

type traceableBOMEventType = "TRACEABLE_BOM_RECORD_CHANGED"
                             | "TRACEABLE_BOM_LOWER_CHANGED"
                             | "DELETE_DATA"
                             | "LOAD_TRACEABLE_CONFIG"
                             | "SAVE_SN_TRACEABLE_BOM_RECORD";

@Injectable({
    providedIn: 'root'
})
export class TraceableBOMDomain extends EventQueueService<traceableBOMEventType,any> implements DomainInterface {

    recordEdited: boolean;
    newRecord: boolean;
    relationDataEdited: boolean;
    saveDataDisable: boolean;
    isScreenReadOnly: boolean;
    savedIsScreenReadOnly: boolean;
    currentRecordIndex: number;
    currentSelectedRecord: SnBomUpper = {};
    currentSelectedRecordOriginalData: SnBomUpper;
    traceableBOMUpperListGridData: SnBomUpper[];
    traceableBOMUpperListOriginalGridData: SnBomUpper[];
    traceableBOMUpperGridResults: SnBomUpper[];
    itemConfigRequired: string;
    modKeyMemo: string;
    lowerLevelGridSettings: any = {};
    lowerRelSaveDeleteEnabled: boolean;
    memoText: string;
    memoTextEdited: boolean;
    modKeyData: boolean;
    query: any;
    lowerAttachmentBarComponents: TipAttachmentBarComponent[];
    copyUlsn: number;
    isUpperQueryState: boolean;
    isUpperListState: boolean;
    isLowerRelState: boolean;
    partNumberMRUValues: string[];
    workOrderMRUValues: string[];
    snPwadmin: SnPwadmin;
    accessType: string;
    traceableBOMLowerRelOriginalGridData: SnBomLower[];
    traceableBOMLowerRelGridData: SnBomLower[];
    traceableBOMLowerGridResults: SnBomLower[];
    mapSource: DataSource;
    lowerRelDataEdited: boolean;
    ulCommentsAttachSettings: TipAttachmentSettings;
    dataLoading: boolean;
    unfilteredLowerRecords: SnBomLower[];
    currentSelectedLowerRecord: SnBomLower;
    recordCopiedFrom: SnBomUpper;
    upperAttachmentBarComponents: TipAttachmentBarComponent[];
    queryPartNumberSelector: string;
    queryPartCriticalitySelector: string;
    currentRecordLowerIndex: number;
    businessUnit: string;
    lowerRelAttachmentBarComponent: TipAttachmentBarComponent;
    lowerRelAttachSettings: TipAttachmentSettings;

    constructor() {
        super();

        this.activate();

    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    activate () {

        this.recordEdited = false;
        this.newRecord = false;
        this.relationDataEdited = false;
        this.saveDataDisable = true;
        this.isScreenReadOnly = false;
        this.savedIsScreenReadOnly = false;
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = {};
        this.currentSelectedRecordOriginalData = {};
        this.traceableBOMUpperListGridData = [];
        this.traceableBOMUpperListOriginalGridData = [];
        this.traceableBOMUpperGridResults = [];
        this.query = {
            "active": true
        };
        this.itemConfigRequired = null
        this.modKeyMemo = '';
        this.lowerLevelGridSettings = {};
        this.lowerRelSaveDeleteEnabled = true;
        this.memoText = "";
        this.memoTextEdited = false;
        this.currentRecordLowerIndex = -1;
        this.currentSelectedLowerRecord = {};
        this.lowerAttachmentBarComponents = [];
        this.modKeyData = false;
        this.copyUlsn = null;
    }
    clear() {};

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.memoTextEdited = false;
        this.itemConfigRequired = null;
        this.modKeyData = false;
        this.lowerRelSaveDeleteEnabled = true;
    }
}