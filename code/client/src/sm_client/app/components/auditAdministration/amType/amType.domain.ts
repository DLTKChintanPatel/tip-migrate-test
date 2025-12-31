import DataSource from 'devextreme/data/data_source';
import { AmType } from 'src/sm_client/app/common/dataservice/domain/amType.model';
import { LocalizationService } from 'src/sm_client/app/common/localizationService/localizationService';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { DomainInterface } from "../../../interfaces/domain.interface";

export type AmTypeDomainEventType = "AM_TYPE_RECORD_CHANGED" | "AM_TYPE_RECORD_CHANGED_CHILD" | "SAVE_CONFIGURATION" | "AM_SHOW_HISTORY_CHANGED" | "UI_CONFIG_LANGUAGE_CHANGED";

@Injectable({
    providedIn: 'root'
})
export class AmTypeDomain extends EventQueueService<AmTypeDomainEventType, any> implements DomainInterface {
    userData: any;
    recordEdited: boolean;
    newRecord: boolean;
    relationDataEdited: boolean;
    saveDataDisable: boolean;
    isScreenReadOnly: boolean;
    savedIsScreenReadOnly: boolean;
    showHistory: boolean;
    memoTextEdited: boolean;
    saveDataWarningModalActive: boolean;
    currentRecordIndex: number;
    savedCurrentRecordIndex: number;
    savedamTypeFilterValue: string;
    amTypeFilterValue: string;
    mapSource: DataSource;
    currentSelectedRecord: AmType = {};
    localizationService: LocalizationService;
    amTypeGridOriginalData: AmType[];
    amTypeGridData: AmType[];
    amTypeGridResults: AmType[];
    savedamTypeGridOriginalData: AmType[];
    savedamTypeGridData: AmType[];
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    currentSelectedRecordOriginalData: AmType;
    previouslySelectedRecordIndex: number;
    firstLoad: boolean;
    memoText: string;
    attachmentSettings: TipAttachmentSettings;

    constructor () {
        super();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.setUserData(userData);   
    }

    setUserData(userData: any) {
        this.userData = userData;
    }

    shouldClear(userData: any): boolean {
        return (userData && this.userData && this.userData.businessUnit !== userData.businessUnit)
    }

    clear () {
        this.recordEdited = false;
        this.newRecord = false;
        this.relationDataEdited = false;
        this.saveDataDisable = true;
        this.isScreenReadOnly = false;
        this.savedIsScreenReadOnly = false;
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.amTypeGridOriginalData = [];
        this.amTypeGridData = [];
        this.amTypeGridResults = [];
        this.amTypeFilterValue = "";
        this.savedCurrentRecordIndex = 0;
        this.savedamTypeGridOriginalData = [];
        this.savedamTypeGridData = [];
        this.savedamTypeFilterValue = "";
        this.showHistory = false;
        this.memoTextEdited = false;
        this.mapSource = null;
        this.allAttachmentBarComponents = [];
        this.saveDataWarningModalActive = false;
    }

    updateAmTypeGridData() {
        if (this.currentSelectedRecordOriginalData.typeRev > 1) {
            if (this.amTypeGridOriginalData && this.amTypeGridOriginalData.length > 0) {
                let rowIndex = this.amTypeGridOriginalData.findIndex(item => item.type == this.currentSelectedRecordOriginalData.type);
                if (rowIndex != -1) {
                    this.amTypeGridOriginalData[rowIndex] = this.currentSelectedRecordOriginalData;
                }
            }
            if (this.amTypeGridData && this.amTypeGridData.length > 0) {
                let rowIndex = this.amTypeGridData.findIndex(item => item.type == this.currentSelectedRecordOriginalData.type);
                if (rowIndex != -1) {
                    this.amTypeGridData[rowIndex] = this.currentSelectedRecordOriginalData;
                    this.createMapSource();
                }
            }
            if (this.amTypeGridResults && this.amTypeGridResults.length > 0) {
                let rowIndex = this.amTypeGridResults.findIndex(item => item.type == this.currentSelectedRecordOriginalData.type);
                if (rowIndex != -1) {
                    this.amTypeGridResults[rowIndex] = this.currentSelectedRecordOriginalData;
                }
            }
        } else {
            this.amTypeGridOriginalData.push(this.currentSelectedRecordOriginalData);
            this.amTypeGridData.push(this.currentSelectedRecordOriginalData);
            this.amTypeGridResults.push(this.currentSelectedRecordOriginalData);
            this.createMapSource();
        }
    }

    createMapSource() {
        this.mapSource = new DataSource({
            "store":    this.amTypeGridData,
            "paginate": false
        });
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.memoTextEdited = false;
    }
}