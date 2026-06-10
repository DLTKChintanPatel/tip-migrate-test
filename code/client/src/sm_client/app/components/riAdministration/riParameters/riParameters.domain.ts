'use strict';

import { Injectable } from '@angular/core';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { DomainEventTypes } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import DataSource from 'devextreme/data/data_source';
import { RiParameters } from './riParameters.component';
import { RiSetupHistDTO } from 'src/sm_client/app/common/dataservice/dto/riSetupHistDTO.model';
import { ActivationService } from './activation/activation.service';
import { CodeusageService } from './codeUsage/codeUsage.service';
import { CommentsService } from './comments/comments.service';
import { CriteriaService } from './criteria/criteria.service';
import { DefaultService } from './default/default.service';
import { IntegrationService } from './integration/integration.service';
import { ReportSetupService } from './reportSetup/reportSetup.service';
import { RevisionHistoryService } from './revisionHistory/revisionHistory.service';
import { AutomaticSamplingService } from './sampling/automaticSampling/automaticSampling.service';
import { GeneralService } from './sampling/general/general.service';
import { SkipLotService } from './skipLot/skipLot.service';
import { ValidationService } from './validation/validation.service';
import { RiParametersService } from './riParameters.service';
import { RiSetup } from 'src/sm_client/app/common/dataservice/domain/riSetup.model';
import { GSampleLevels } from 'src/sm_client/app/common/dataservice/domain/gSampleLevels.model';
import { GSamplePlans } from 'src/sm_client/app/common/dataservice/domain/gSamplePlans.model';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { LocalizationService } from 'src/sm_client/app/common/localizationService/localizationService';
import { RiPwadmin } from 'src/sm_client/app/common/dataservice/domain/riPwadmin.model';
import { GAutoLevel } from 'src/sm_client/app/common/dataservice/domain/gAutoLevel.model';
import { GOperationStatus } from 'src/sm_client/app/common/dataservice/domain/gOperationStatus.model';

export type RiParametersDomainEventTypes = DomainEventTypes | 'CANCEL_RI_PARAMETERS_CHANGES'
| 'RI_SETUP_LOADED' | 'RI_REVISION_HISTORY_RECORD_CHANGED' | "UI_CONFIG_LANGUAGE_CHANGED"
| 'CREATE_RI_PARAMETER_REVISION';

@Injectable({
  providedIn: 'root',
})
export class RiParametersDomain extends EventQueueService<RiParametersDomainEventTypes, any> {
    isScreenReadOnly: boolean;
    riSetup: RiSetup;
    recordIsEdited: boolean;
    loadRevisions: boolean;
    loadRiSetupByRevision: boolean;
    currentSelectedRevision: ExtendedRiSetup;
    revisionHistoryData: RiSetupHistDTO[];
    currentRevisionHistoryGridResults: RiSetupHistDTO[];
    currentRevisionHistoryIndex: number;
    currentRiSetupSn: number;
    inspectionLevelList: GSampleLevels[];
    methodList: GSamplePlans[];
    identificationUILayout: string;
    identificationUILayoutChanged: boolean;
    identificationScreenName: string;
    traceableResultUILayout: string;
    traceableResultUILayoutChanged: boolean;
    nontraceableResultUILayout: string;
    nontraceableResultUILayoutChanged: boolean;
    commentsTextUpdated: boolean;
    actualCommentsText: string;
    pageHeaderTextUpdated: boolean;
    actualPageHeaderText: string;
    pageFooterTextUpdated: boolean;
    actualPageFooterText: string;
    allAttachmentBar: TipAttachmentBarComponent[];
    allAttachmentBarSettings: TipAttachmentSettings[];
    mapSource: DataSource;
    localizationService: LocalizationService;
    stateController: RiParameters;
    riPwadmin: RiPwadmin;
    autoInspectionList: GAutoLevel[];
    operationStati: GOperationStatus[];
    focusId: string;
    datedetailUILayoutChanged: boolean;
    datedetailUILayout: string;
    latestRiSetupSn?: number;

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
        this.identificationUILayout = "";
        this.identificationUILayoutChanged = false;
        this.identificationScreenName = "receivingInspectionIdentification";

        // UI layout
        this.traceableResultUILayout = "";
        this.traceableResultUILayoutChanged = false;

        // UI layout
        this.nontraceableResultUILayout = "";
        this.nontraceableResultUILayoutChanged = false;

        // Memo text
        this.commentsTextUpdated = false;
        this.actualCommentsText = "";
        this.pageHeaderTextUpdated = false;
        this.actualPageHeaderText = "";
        this.pageFooterTextUpdated = false;
        this.actualPageFooterText = "";

        this.allAttachmentBar = [];
        this.allAttachmentBarSettings = [];

        // Ri Maintenance
        this.datedetailUILayoutChanged = false;
        this.datedetailUILayout = null;
    }

    cancelChanges() {
        this.recordIsEdited = false;
        this.pageHeaderTextUpdated = false;
        this.pageFooterTextUpdated = false;
        this.commentsTextUpdated = false;
        this.identificationUILayout = "";
        this.identificationUILayoutChanged = false;
        this.commentsTextUpdated = false;
        this.actualCommentsText = "";
        this.pageHeaderTextUpdated = false;
        this.actualPageHeaderText = "";
        this.pageFooterTextUpdated = false;
        this.actualPageFooterText = "";
        this.traceableResultUILayout = "";
        this.traceableResultUILayoutChanged = false;
        this.nontraceableResultUILayout = "";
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
        this.currentRevisionHistoryGridResults = (this.mapSource.store() as any)._array.slice();
    }
}

export type AllRiParametersServiceTypes = RiParametersService | ActivationService | CodeusageService | CommentsService |  CriteriaService |  DefaultService |  IntegrationService | ReportSetupService | RevisionHistoryService | GeneralService | AutomaticSamplingService | SkipLotService | ValidationService;

export interface ExtendedRiSetup extends RiSetup  {
    commentsText?: string,
    pageHeaderText?: string,
    pageFooterText?: string
};

