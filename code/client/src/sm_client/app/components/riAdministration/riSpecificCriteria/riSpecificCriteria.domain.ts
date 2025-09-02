'use strict';
import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { CustomTabInfoListSettings, GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { RiCriteria } from 'src/sm_client/app/common/dataservice/domain/RiCriteria.model';
import * as lodash from 'lodash';
import { CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import { CustomElementDTO } from 'src/sm_client/app/common/dataservice/dto/customElementDTO.model';
import { RiCritRequiredTools } from 'src/sm_client/app/common/dataservice/domain/RiCritRequiredTools.model';
import { RiPwadmin } from 'src/sm_client/app/common/dataservice/domain/riPwadmin.model';
import { RiSetup } from 'src/sm_client/app/common/dataservice/domain/riSetup.model';
import { UserData } from 'src/sm_client/app/common/user/user';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type RiSpecificCriteriaDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class RiSpecificCriteriaDomain extends EventQueueService<RiSpecificCriteriaDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<RiCriteria, RiSpecificCriteriaDomainEventTypes> {
    currentRecordIndex: number,
    currentGridResults: (RiCriteria) [],
    recordEdited: boolean,
    currentSelectedRecord: RiCriteria,
    record: RiCriteria,
    originalGridData: (RiCriteria) [],
    newRecord: boolean,
    queryData: RiSpecificCriteriaQueryData,
    userData: RiSpecificCriteriaQueryData,
    businessUnit: string,
    dataGrid: GridComponent,
    gridSettings: any,
    buIndependent: boolean,
    menuAccessKey: string,
    tabInfoList: TabInfo[],
    viewOnly: boolean,
    partNumberMRUValues: string[],
    customerNumberMRUValues: string[],
    supplierMRUValues: string[],
    siteCodeList: string[],
    memoText: string,
    memoTextEdited: boolean,
    customTabSettings: CustomTabInfoListSettings,
    segmentRecord: CustomElementDTO,
    disableCopyHeader: boolean,
    requiredToolsList: RiCritRequiredTools[],
    copycurrentSelectedRecord: RiCriteria,
    requiredToolChanged: boolean,
    riSetup: RiSetup,
    riPwadmin: RiPwadmin,
    copyWizQuery: RiSpecificCriteriaCopyWizardData,
    newHeaderObj: RiSpecificCriteriaCopyWizardData,
    userAcceptedWarnings: string[],
    customDataEdited: boolean,
    charDimPropertiesChanged: boolean,
    charDimProperties: { dimXMax?: string; dimXMin?: string; dimYMax?: string; dimYMin?: string; };
    focusId: string,
    savedDataWarningMsgs: string[][],
    workInstructions: any,
    isCritCreated: boolean,
    newSpecCritList: RiCriteria[],
    instructionAttachmentBarCommon: TipAttachmentBarComponent,
    dmTemplateAttachmentBarCommon: TipAttachmentBarComponent,
    visibleAttachmentBarCommon: TipAttachmentBarComponent,
    allAttachmentBarComponents: TipAttachmentBarComponent[];

    constructor () {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'RIfrmRICriteria70';
        this.customTabSettings = this.getTabSettings();
        this.tabInfoList = GenericCodeMaintenanceUtils.getCustomTabInfoList("app.rispecificcriteria", this.customTabSettings);
        this.clear();
    }

    getTabSettings(): CustomTabInfoListSettings {
        return [
            {
                title:  'QUERY',
                url:    'query',
                name:   CODE_MAINTENANCE_TABS.QUERY,
            },
            {
                title:  'LIST',
                url:    'list',
                name:   CODE_MAINTENANCE_TABS.LIST,
            },
            {
                title:  'SPECIFIC_CRITERIA',
                url:    'formview',
                name:   CODE_MAINTENANCE_TABS.FORM_VIEW,
            },
            {
                title:  'REVIEW_APPROVAL',
                url:    'review',
                name:   'review',
            },
            {
                title:  'CRITERIA_USAGE',
                url:    'usage',
                name:   'usage',
            }]
    }

    onBusinessUnitUpdated(userData: UserData) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: UserData): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {
        this.clearQueryData();
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.record = {};
        this.copyWizQuery = {};
        this.newHeaderObj = {};
        this.charDimProperties = {};
        this.riPwadmin = {};
        this.riSetup = {};
    }

    getOriginalGridData() {
        return this.originalGridData;
    }

    getCurrentGridResults() {
        return this.currentGridResults;
    }

    getCurrentSelectedRecord() {
        return this.currentSelectedRecord;
    }

    getCurrentRecordIndex() {
        return this.currentRecordIndex;
    }

    getGridSetting() {
        return this.gridSettings;
    }

    setOriginalGridData(originalGridData: RiCriteria[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: RiCriteria[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: RiCriteria) {
        this.currentSelectedRecord = currentSelectedRecord;
        this.record = lodash.cloneDeep(this.currentSelectedRecord);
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

    getNewRecord(userData: any): RiCriteria {
        this.copyWizQuery = {};
        this.newHeaderObj = {};
        this.requiredToolsList = [];
        return {
            measurementType:            'A',
            planCode:                   this.riSetup.sampMthdDflt ?? "",
            aql:                        this.riSetup.aqlDflt ?? 0,
            inspectionLevel:            this.riSetup.inspLevelDflt ?? "",
            units2:                     this.riSetup.defUnits ?? "",
            classification:             "",
            firstarticle:               this.riSetup.inspTypeDflt == "F" ? "T" : "F",
            lotByLot:                   this.riSetup.inspTypeDflt == "L" ? "T" : "F",
            periodicInsp:               this.riSetup.inspTypeDflt == "P" ? "T" : "F",
            sourceInsp:                 "F",
            appliesToCertify:           "F",
            engineering:                this.riSetup.inspTypeDflt == "E" ? "T" : "F",
            partNumber:                 null,
            customerNumber:             userData.restrictCustomer ?? null,
            preloadQtyType:             "1",
            attachmentGrpViewable:      0,
            attachmentGrp:              0,
            attachmentGrpTemplate:      0,
            toolNumbersRequired:        "F",
            minimumNumberToolsRequired: 0,
            allowAttributeSpecs:        "F",
            riCriteriaPk:               0,
            critSn:                     0,
            measurementReq:             "F",
            periodType:                 "N",
            accountability:             "C",
            critStatus:                 this.riSetup.reqCritApproval == "F" ? "A" : "W",
            toleranceType:              "T",
            dateExpires:                null,
            spcCritSn:                  null,
            businessUnit:               userData.businessUnit,
            machineCapable:             "F",
            machineDataRetrievalMethod: "S",
            critDate:                   null
        };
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

    clearQueryData(){
        this.queryData = {
            active: true,
            usingChildren: false,
        };
        this.userData = {
            active: true,
            usingChildren: false,
        };
        this.copyWizQuery = {};
    }
    
    setAttachmentBarsInCommon(instructionAttachmentBar: TipAttachmentBarComponent, dmTemplateAttachmentBar: TipAttachmentBarComponent, visibleAttachmentBar: TipAttachmentBarComponent) {
        this.instructionAttachmentBarCommon = instructionAttachmentBar;
        this.dmTemplateAttachmentBarCommon = dmTemplateAttachmentBar;
        this.visibleAttachmentBarCommon = visibleAttachmentBar;
    }
}

interface RiSpecificCriteriaQueryData {
    active?: boolean; 
    usingChildren?: boolean;
    partNumber?: string;
    partRevision?: string;
    supplierNumber?: string;
    siteCode?: string;
    manufacturer?: string;
    poNumber?: string;
    poLine?: number;
    machineDataDeviceId?: string;
    customer?: string;
    critCode?: string;
    dateRevisedFrom?: string;
    dateRevisedTo?: string;
    revisedBy?: string;
    skillLevel?: string;
    accountability?: string;
}

export interface RiSpecificCriteriaCopyWizardData {
    critCode?: string;
    partNumber?: string;
    partRevision?: string;
    supplier?: string;
    siteCode?: string;
    manufacturer?: string;
    poNumber?: string;
    poLine?: number;
}
