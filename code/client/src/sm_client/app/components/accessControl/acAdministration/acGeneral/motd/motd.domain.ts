import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { GMotd } from 'src/sm_client/app/common/dataservice/domain/gMotd.model';
import { TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { CustomTabInfoListSettings, GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';

export type MotdDomainEventTypes = "CANCEL_MOTD_CHANGES" | "SAVE_MOTD_CHANGES" | "MOTD_RECORD_CHANGED" 
                                    | "DELETE_RECORD_CONFIRM" | "DELETE_DATA";

export interface ExtendedGMotd {
    gmotdPk?: number;
    motdSn?: number;
    motdTitle?: string;
    motdMtsn?: number;
    expireDate?: string | Date;
    readEveryLogin?: string | boolean;
    appliesToAc?: string | boolean;
    appliesToCa?: string | boolean;
    appliesToGt?: string | boolean;
    appliesToIp?: string | boolean;
    appliesToNc?: string | boolean;
    appliesToRi?: string | boolean;
    appliesToSn?: string | boolean;
    appliesToSpc?: string | boolean;
    appliesToSr?: string | boolean;
    appliesToAm?: string | boolean;
    businessUnit?: string | boolean;
    appliesToCh?: string | boolean;
    appliesToTm?: string | boolean;
    attachmentGrp?: number;
    appliesToDm?: string | boolean;
    appliesToDmv?: string | boolean;
    dmvUnrestricted?: string | boolean;
    appliesToSpr?: string | boolean;
    appliesToSfe?: string | boolean;
    gMotdExt?: ExtendedGMotdExt;
    motdCommentText?: string;
    commentsUpdated?: boolean;
    isScreenReadOnly?: boolean;
    expireDateValue?: string | Date;
    motdTextUpdated?: boolean;
}
export interface ExtendedGMotdExt {
    gmotdPk?: number;
    motdSn?: number;
    businessUnit?: string;
    appliesToApq?: string | boolean;
    appliesToRsk?: string | boolean;
    appliesToFme?: string | boolean;
    appliesToGtStockRooms?: string | boolean;
    appliesToCm?: string | boolean;
    appliesToSfe?: string | boolean;
}

export interface QueryDataType {
    "motdTitle":       boolean,
    "expireDateFrom":  boolean,
    "expireDateTo":    boolean,
    "readEveryLogin":  boolean,
    "appliesToAc":     boolean,
    "appliesToCa":     boolean,
    "appliesToGt":     boolean,
    "appliesToIp":     boolean,
    "appliesToNc":     boolean,
    "appliesToRi":     boolean,
    "appliesToSn":     boolean,
    "appliesToSpc":    boolean,
    "appliesToSr":     boolean,
    "appliesToAm":     boolean,
    "appliesToCh":     boolean,
    "appliesToTm":     boolean,
    "appliesToDm":     boolean,
    "appliesToDmv":    boolean,
    "appliesToSpr":    boolean,
    "appliesToSfe":    boolean,
    "dmvUnrestricted": boolean,
    "toggledCheck":    boolean,
    "appliesToApq":    boolean,
    "appliesToRsk":    boolean,
    "appliesToFme":    boolean,
    "appliesToCm":     boolean,
}

export class MotdDomain extends EventQueueService<MotdDomainEventTypes, any> implements DomainInterface{
    businessUnit: string;
    active: boolean;
    includeChild: boolean;
    queryData: QueryDataType;
    recordEdited: boolean;
    newRecord: boolean;
    saveDataDisable: boolean;
    originalGridData: any[];
    currentMotdGridResults: ExtendedGMotd[];
    accessType: string;
    readOnly: boolean;
    allAttachmentBarSettings: any[];
    assetTypeStockRoomList: any[];
    gtAccessList: any[];
    hideCheckAllBtn: boolean;
    booleanFields: string[];
    booleanExtFields: string[];
    selectedRow: ExtendedGMotd;
    motdListGridData: any;
    currentRecordIndex: number;
    origRow: any;
    currentSelectedRecord: any;
    queryMotdTitle: string;
    queryMotdDateExpire: string;
    mapSource: any;
    dataGrid: GridComponent;
    gridSettings: any;
    customTabSettings: CustomTabInfoListSettings;
    tabInfoList: TabInfo[];
    
    constructor () {
        super();
        this.clear();
        this.customTabSettings = this.getTabSettings();
        this.tabInfoList = GenericCodeMaintenanceUtils.getCustomTabInfoList('app.motd', this.customTabSettings);

    }
    
    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
    }

    clear () {
        this.mapSource = [];
        this.active = true;
        this.includeChild = false;
        this.queryData = {} as QueryDataType;
        this.queryData.toggledCheck = true;
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentMotdGridResults = [];
        this.accessType = "";
        this.readOnly = false;
        this.allAttachmentBarSettings = [];
        this.assetTypeStockRoomList = [];
        this.gtAccessList = [];
        this.hideCheckAllBtn = false;
        this.booleanFields = this.getBooleanFields();
        this.booleanExtFields = this.getBooleanExtFields();
    }
    
    getTabSettings() {
        return [
            {
                title:'QUERY',
                url:'motdquery',
                name:'motdquery',
            },
            {
                title:'LIST',
                url:'motdlist',
                name:'motdlist',
            },
            {
                title:'MESSAGE_OF_THE_DAY',
                url:'motddetail',
                name:'motddetail',
            },
        ]
    }
    getStockRoomDetailDescription(gtAccess) {
        return gtAccess.gtype + " " + gtAccess.stockRoom + " - " + (gtAccess.gtTypeDesc != null ? gtAccess.gtTypeDesc : "");
    }

    getBooleanFields() {
        return [
            "readEveryLogin",
            "appliesToAc",
            "appliesToCa",
            "appliesToGt",
            "appliesToIp",
            "appliesToNc",
            "appliesToRi",
            "appliesToSn",
            "appliesToSpc",
            "appliesToSr",
            "appliesToAm",
            "appliesToCh",
            "appliesToTm",
            "appliesToDm",
            "appliesToDmv",
            "appliesToSpr",
            "appliesToSfe",
            "dmvUnrestricted",
        ];
    }

    getBooleanExtFields() {
        return [
            "appliesToApq",
            "appliesToRsk",
            "appliesToFme",
            "appliesToCm",
        ];
    }

    getOriginalGridData() {
        return this.originalGridData;
    }

    getCurrentMotdGridResults() {
        return this.currentMotdGridResults;
    }

    getCurrentSelectedRecord() {
        return this.currentSelectedRecord;
    }

    getCurrentRecordIndex() {
        return this.currentRecordIndex;
    }

    setCurrentGridResults(gridResults: GMotd[]) {
        this.currentMotdGridResults = gridResults;
    }

    setCurrentSelectedRecord(record: GMotd) {
        this.currentSelectedRecord = record;
    }

    setCurrentRecordIndex(index: number) {
        this.currentRecordIndex = index;
    }

    setGridSetting(gridSettings) {
        this.gridSettings = gridSettings;
    }

    getGridSetting() { 
        return this.gridSettings;
    }

    getTabInfoList() {
        return this.tabInfoList;
    }
}