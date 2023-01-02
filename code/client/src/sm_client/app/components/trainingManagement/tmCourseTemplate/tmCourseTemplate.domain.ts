import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { DOMAIN_EVENT_TYPES } from "../../common/enums-angular";
import { TmCourseTemplates } from "src/sm_client/app/common/dataservice/domain/tmCourseTemplates.model";
import { TmCourseTemplateResponseDTO } from "src/sm_client/app/common/dataservice/dto/tmCourseTemplateResponseDTO.model";
import { QueryBuilderConfig } from "../../tipBasicComponents/query-builder/query-builder.types";


export type TmCourseTemplateDomainEventType = "CREATE_APQ" | "SAVE_APQ" | "APQ_RECORD_CHANGED" | "MAKE_SCREEN_VIEW_ONLY"| "PROCESS_TO_NEXT_STATUS";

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
    query: any;
    durationTypeList: string[];
    tmSetup: any;
    allAttachmentBarSettings: any[];
    isScreenReadOnly: boolean;
    currentTmCourseTemplateGridResults: TmCourseTemplates[];
    originalRecord: TmCourseTemplates;
    memoText: String = null;
    queryArg: QueryBuilderConfig;
    activeRecords: any;
    qfQuery: any;
    firstLoad: boolean;
    
    constructor() {
        super();
        this.recordEdited = false;
        this.newRecord = false;
        this.relationDataEdited = false;
        this.saveDataDisable = true;
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.tmCourseTemplateListData = [];
        this.query = {};
        this.durationTypeList = [ 'H', 'D', 'W', 'M', 'Y' ];
        this.tmSetup = {};
        this.allAttachmentBarSettings = [];
        this.isScreenReadOnly = false;
        this.currentTmCourseTemplateGridResults = [];
        this.originalRecord = {};
        this.queryArg = null;
        this.activeRecords = { "active": { 'val': true, 'display': 'ACTIVE' } };
        this.qfQuery = null;
        this.originalGridData = [];
        this.firstLoad = true; //TODO:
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