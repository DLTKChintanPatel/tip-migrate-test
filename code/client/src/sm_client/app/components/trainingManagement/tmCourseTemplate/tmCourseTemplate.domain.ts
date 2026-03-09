import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { TmCourseTemplates } from "src/sm_client/app/common/dataservice/domain/tmCourseTemplates.model";
import { QueryBuilderConfig, QueryBuilderQueryType } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types";
import { TmSetup } from "src/sm_client/app/common/dataservice/domain/tmSetup.model";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type TmCourseTemplateDomainEventType = "RECORD_CHANGED";

@Injectable({
    providedIn: 'root'
})
export class TmCourseTemplateDomain extends EventQueueService<TmCourseTemplateDomainEventType, any> implements DomainInterface {
    userData: any;
    recordEdited: boolean;
    newRecord: boolean;
    relationDataEdited: boolean;
    saveDataDisable: boolean;
    currentRecordIndex: number;
    currentSelectedRecord: TmCourseTemplates;
    tmCourseTemplateListData: TmCourseTemplates[];
    originalGridData: TmCourseTemplates[];
    durationTypeList: string[];
    tmSetup: TmSetup;
    allAttachmentBarComponent: TipAttachmentBarComponent[];
    isScreenReadOnly: boolean;
    currentTmCourseTemplateGridResults: TmCourseTemplates[];
    originalRecord: TmCourseTemplates;
    memoText: string;
    queryArg: QueryBuilderConfig;
    activeRecords: any;
    qfQuery: QueryBuilderQueryType;
    firstLoad: boolean;
    memoTextEdited: boolean;
    attachmentSettings: TipAttachmentSettings;

    constructor() {
        super();
        this.isScreenReadOnly = false;
        this.queryArg = null;
        this.activeRecords = { "active": { 'val': true, 'display': 'ACTIVE' } };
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

    clear() {
        this.recordEdited = false;
        this.newRecord = false;
        this.relationDataEdited = false;
        this.saveDataDisable = true;
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.tmCourseTemplateListData = [];
        this.durationTypeList = [ 'H', 'D', 'W', 'M', 'Y' ];
        this.tmSetup = {};
        this.allAttachmentBarComponent = [];
        this.currentTmCourseTemplateGridResults = [];
        this.originalRecord = {};
        this.qfQuery = null;
        this.firstLoad = true;
        this.originalGridData = [];
        this.memoTextEdited = false;
        this.memoText = "";
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    saveCancel() {
        this.recordEdited = false;
        this.saveDataDisable = true;
    }
} 