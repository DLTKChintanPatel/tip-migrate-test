import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { GtCalCriteria } from 'src/sm_client/app/common/dataservice/domain/gtCalCriteria.model';
import { DomainInterface } from "../../../interfaces/domain.interface";

export type DefaultCalibrationDomainEventTypes = "CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED" | "UPDATE_DOMAIN_OBJ";

export interface GtCalCriteriaExtendedType extends GtCalCriteria {
    instText?: string;
    isInstTextRevised?: string;
    isReviewTextRevised?: string;
}

@Injectable({
    providedIn: 'root',
})
export class DefaultCalibrationDomain extends EventQueueService<DefaultCalibrationDomainEventTypes, any> implements DomainInterface {
    businessUnit: string;
    userData: any;
    saveDataDisable: boolean;
    currentCritRecordIndex: number;
    currentGridResults: GtCalCriteria[];
    selectedListRow: GtCalCriteriaExtendedType;
    currentRecordIndex: number;
    criteriaGridData: GtCalCriteria[];
    modifiedCritRecord: GtCalCriteriaExtendedType;
    allAttachmentBarSettings: TipAttachmentBarComponent[];
    focusId: string;
    savedDataWarningMsgs: string[][];
    accessType: string;
    dmTemplateAttachmentBar: TipAttachmentBarComponent;
    dmTemplateAttachmentSettings: TipAttachmentSettings;

    constructor() {
        super();
        this.saveDataDisable = false;
        this.criteriaGridData = [];
        this.selectedListRow = null;
        this.currentCritRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.modifiedCritRecord = null;
        this.allAttachmentBarSettings = [];
    }
    
    onBusinessUnitUpdated(userData: any): void {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return (userData && this.businessUnit !== userData.businessUnit)
    }

    clear(): void {
        this.criteriaGridData = [];
        this.selectedListRow = null;
        this.currentCritRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
    }
}