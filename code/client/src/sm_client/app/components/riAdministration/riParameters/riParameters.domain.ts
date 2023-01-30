// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { TempEmptyModel } from '../../../common/dataservice/domain/tempEmptyModel.model';

import { DomainEventTypes } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import DataSource from 'devextreme/data/data_source';
import { RiParameters } from './riParameters.component';
import { RiSetupHistDTO } from 'src/sm_client/app/common/dataservice/dto/riSetupHistDTO.model';

export type RiParametersDomainEventTypes = DomainEventTypes | 'CANCEL_RI_PARAMETERS_CHANGES'
| 'RI_SETUP_LOADED' | 'RI_REVISION_HISTORY_RECORD_CHANGED' | "UI_CONFIG_LANGUAGE_CHANGED"
| 'CREATE_RI_PARAMETER_REVISION';

@Injectable({
  providedIn: 'root',
})
export class RiParametersDomain extends EventQueueService<RiParametersDomainEventTypes, any> {
    isScreenReadOnly: boolean;
    riSetup: {};
    recordIsEdited: boolean;
    loadRevisions: boolean;
    loadRiSetupByRevision: boolean;
    currentSelectedRevision: any;
    revisionHistoryData: RiSetupHistDTO[];
    currentRevisionHistoryGridResults: any[];
    currentRevisionHistoryIndex: number;
    currentRiSetupSn: number;
    inspectionLevelList: any[];
    methodList: any[];
    identificationUILayout: any;
    identificationUILayoutChanged: boolean;
    identificationScreenName: string;
    traceableResultUILayout: {};
    traceableResultUILayoutChanged: boolean;
    nontraceableResultUILayout: {};
    nontraceableResultUILayoutChanged: boolean;
    commentsTextUpdated: boolean;
    actualCommentsText: any;
    pageHeaderTextUpdated: boolean;
    actualPageHeaderText: any;
    pageFooterTextUpdated: boolean;
    actualPageFooterText: any;
    allAttachmentBarSettings: any[];
    mapSource: any;
    localizationService: any;
    stateController: RiParameters;
    riPwadmin: any;
    autoInspectionList: any;
    operationStati: any;
    focusId: any;
    constructor () {
        super();
        this.isScreenReadOnly = true;
        this.riSetup = {};
        this.clear();
    }
    clear() {
        // General
        this.recordIsEdited = false;
        this.loadRevisions = true;
        this.loadRiSetupByRevision = false;
        this.localizationService = {};
        // Revision History
        this.currentSelectedRevision = {};
        this.revisionHistoryData = [];
        this.currentRevisionHistoryGridResults = [];
        this.currentRevisionHistoryIndex = 0;
        this.currentRiSetupSn = 0;

        // DropDown options
        this.inspectionLevelList = [];
        this.methodList = [];

        // UI layout
        this.identificationUILayout = {};
        this.identificationUILayoutChanged = false;
        this.identificationScreenName = "receivingInspectionIdentification";

        // UI layout
        this.traceableResultUILayout = {};
        this.traceableResultUILayoutChanged = false;

        // UI layout
        this.nontraceableResultUILayout = {};
        this.nontraceableResultUILayoutChanged = false;

        // Memo text
        this.commentsTextUpdated = false;
        this.actualCommentsText = "";
        this.pageHeaderTextUpdated = false;
        this.actualPageHeaderText = "";
        this.pageFooterTextUpdated = false;
        this.actualPageFooterText = "";

        this.allAttachmentBarSettings = [];
    }

    cancelChanges() {
        this.recordIsEdited = false;
        this.pageHeaderTextUpdated = false;
        this.pageFooterTextUpdated = false;
        this.commentsTextUpdated = false;
        this.identificationUILayout = {};
        this.identificationUILayoutChanged = false;
        this.commentsTextUpdated = false;
        this.actualCommentsText = "";
        this.pageHeaderTextUpdated = false;
        this.actualPageHeaderText = "";
        this.pageFooterTextUpdated = false;
        this.actualPageFooterText = "";
        this.traceableResultUILayout = {};
        this.traceableResultUILayoutChanged = false;
        this.nontraceableResultUILayout = {};
        this.nontraceableResultUILayoutChanged = false;
    }

    setRiSetup(riSetup) {
        this.riSetup = riSetup;
    }

    loadRevisionHistoryGrid() {
        this.mapSource = new DataSource({
            "store":    this.revisionHistoryData.slice(),
            "paginate": false
        });
        this.currentRevisionHistoryGridResults = this.mapSource.store()._array;
    }
}
