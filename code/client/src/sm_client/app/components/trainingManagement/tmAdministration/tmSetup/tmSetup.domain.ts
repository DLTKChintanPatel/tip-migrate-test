import { Injectable } from "@angular/core";
import * as lodash from 'lodash';
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TmSetup } from "src/sm_client/app/common/dataservice/domain/tmSetup.model";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type TmSetupDomainEventTypes = "UPDATE_LANG" | "RECORD_CHANGED_OR_SAVED_OR_CANCELED" 
                                       | "RECORD_EDITABLE" | "RECORD_CHANGED";

export interface ExtendedTmSetup extends TmSetup {
    revisionDateString?: string;
}

@Injectable({
    providedIn: 'root',
})

export class TmSetupDomain extends EventQueueService<TmSetupDomainEventTypes, any> implements DomainInterface{
    saveDataDisable: boolean;
    dataChanged: boolean;
    currentSelectedRecord: ExtendedTmSetup;
    originalRecord: ExtendedTmSetup;
    // Keeps the very first original record for edge cases where multiple cancellations occur
    savedOriginalRecord: ExtendedTmSetup;
    currentRecordIndex: number;
    recordNotEditing: boolean;
    firstLoad: boolean;
    allAttachmentBarComponent: TipAttachmentBarComponent[];
    accessType: string;
    businessUnit: string;
    originalSelectedRecord: ExtendedTmSetup;
    originalGridData: ExtendedTmSetup[];
    mappedGridData: ExtendedTmSetup[];
    gridSettings: any;
    module: string;
    dataGrid: GridComponent;
    latestTmSetupSn?: number;
    attachmentSettings: TipAttachmentSettings;

    constructor () {
        super();
        this.clear();
    }
    
    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
    }

    clear () {
        this.saveDataDisable = true;
        this.dataChanged = false;
        this.currentSelectedRecord = null;
        this.originalRecord = null;
        this.savedOriginalRecord = null;
        this.currentRecordIndex = 0;
        this.recordNotEditing = true;
        this.firstLoad = true;
        this.allAttachmentBarComponent = [];
    }

    getSelectedListRow() {
        return this.currentSelectedRecord;
    }

    setScreenAccess() {
        let isEditable = true;
        if (!this.currentSelectedRecord || this.accessType != 'E' || this.recordNotEditing) {
            isEditable = false;
        }
        return isEditable;
    }

    getOriginalGridData() {
        return this.originalGridData;
    }

    getCurrentTmSetupGridResults() {
        return this.mappedGridData;
    }

    getCurrentSelectedRecord() {
        return this.currentSelectedRecord;
    }

    getCurrentRecordIndex() {
        return this.currentRecordIndex;
    }

    setCurrentGridResults(data: ExtendedTmSetup[]) {
        this.mappedGridData = data;
    }

    setCurrentSelectedRecord(record: ExtendedTmSetup) {
        // CRITICAL, FIX: Always use deep clone to prevent reference sharing
        this.currentSelectedRecord = lodash.cloneDeep(record);
        this.originalSelectedRecord = lodash.cloneDeep(this.currentSelectedRecord);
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

}
