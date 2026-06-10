'use strict';
import { Injectable, signal } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { CustomTabInfoListSettings, GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { RiCriteria } from 'src/sm_client/app/common/dataservice/domain/riCriteria.model';
import * as lodash from 'lodash';
import { CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import { CustomElementDTO } from 'src/sm_client/app/common/dataservice/dto/customElementDTO.model';
import { RiCritRequiredTools } from 'src/sm_client/app/common/dataservice/domain/riCritRequiredTools.model';
import { RiPwadmin } from 'src/sm_client/app/common/dataservice/domain/riPwadmin.model';
import { RiSetup } from 'src/sm_client/app/common/dataservice/domain/riSetup.model';
import { UserData } from 'src/sm_client/app/common/user/user';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type RiSpecificCriteriaDomainEventTypes = DomainEventTypes | "COPY_HEADER";

@Injectable({
  providedIn: 'root',
})
export class RiSpecificCriteriaDomain extends EventQueueService<RiSpecificCriteriaDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<RiCriteria, RiSpecificCriteriaDomainEventTypes> {
    // Regular properties (non-reactive)
    userData: RiSpecificCriteriaQueryData;
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    partNumberMRUValues = signal<string[]>([]);
    customerNumberMRUValues = signal<string[]>([]);
    supplierMRUValues = signal<string[]>([]);
    siteCodeList = signal<string[]>([]);
    customTabSettings: CustomTabInfoListSettings;
    segmentRecord: CustomElementDTO;
    userAcceptedWarnings: string[];
    workInstructions: any;
    instructionAttachmentBarCommon: TipAttachmentBarComponent;
    dmTemplateAttachmentBarCommon: TipAttachmentBarComponent;
    visibleAttachmentBarCommon: TipAttachmentBarComponent;
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    allAttachmentBarSettings: TipAttachmentSettings[] = [];

    // Interface-required properties (CodeMaintenanceDomainInterface)
    originalGridData: RiCriteria[] = []; // Backward compatibility - delegates to signal

    // Signal properties (reactive)
    originalGridDataSignal = signal<RiCriteria[]>([]); // Actual signal storage
    queryData = signal<RiSpecificCriteriaQueryData>({}); 
    currentRecordIndex = signal<number>(0);
    currentGridResults = signal<RiCriteria[]>([]);
    currentSelectedRecord = signal<RiCriteria>({});
    record = signal<RiCriteria>({});
    newRecord = signal<boolean>(false);
    viewOnly = signal<boolean>(false);
    recordEdited = signal<boolean>(false);
    memoText = signal<string>('');
    memoTextEdited = signal<boolean>(false);
    disableCopyHeader = signal<boolean>(true);
    requiredToolsList = signal<RiCritRequiredTools[]>([]);
    copycurrentSelectedRecord = signal<RiCriteria>({});
    requiredToolChanged = signal<boolean>(false);
    riSetup = signal<RiSetup>({});
    riPwadmin = signal<RiPwadmin>({});
    copyWizQuery = signal<RiSpecificCriteriaCopyWizardData>({});
    newHeaderObj = signal<RiSpecificCriteriaCopyWizardData>({});
    customDataEdited = signal<boolean>(false);
    charDimPropertiesChanged = signal<boolean>(false);
    charDimProperties = signal<{ dimXMax?: string; dimXMin?: string; dimYMax?: string; dimYMin?: string; }>({});
    focusId = signal<string>('');
    isCritCreated = signal<boolean>(false);
    newSpecCritList = signal<RiCriteria[]>([]);
    savedDataWarningMsgs = signal<string[][]>([]);

    constructor () {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'RIfrmRICriteria70';
        this.customTabSettings = this.getTabSettings();
        this.tabInfoList = GenericCodeMaintenanceUtils.getCustomTabInfoList("/app/rispecificcriteria", this.customTabSettings);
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
        this.recordEdited.set(false);
        this.newRecord.set(false);
        this.originalGridData = [];
        this.originalGridDataSignal.set([]);
        this.currentGridResults.set([]);
        this.record.set({});
        this.copyWizQuery.set({});
        this.newHeaderObj.set({});
        this.charDimProperties.set({});
        this.riPwadmin.set({});
        this.riSetup.set({});
    }

    getOriginalGridData() {
        return this.originalGridDataSignal();
    }

    getCurrentGridResults() {
        return this.currentGridResults();
    }

    getCurrentSelectedRecord() {
        return this.currentSelectedRecord();
    }

    getCurrentRecordIndex() {
        return this.currentRecordIndex();
    }

    getGridSetting() {
        return this.gridSettings;
    }

    setOriginalGridData(originalGridData: RiCriteria[]) {
        this.originalGridData = originalGridData;
        this.originalGridDataSignal.set(originalGridData);
        this.currentGridResults.set(originalGridData);
        
    }

    setCurrentGridResults(currentGridResults: RiCriteria[]) {
        this.currentGridResults.set(currentGridResults);
    }

    setCurrentSelectedRecord(currentSelectedRecord: RiCriteria) {
        this.currentSelectedRecord.set(currentSelectedRecord);
        this.record.set(lodash.cloneDeep(currentSelectedRecord));
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex.set(currentRecordIndex);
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
        this.recordEdited.set(false);
        this.newRecord.set(false);
    }

    getNewRecord(userData: any): RiCriteria {
        this.copyWizQuery.set({});
        this.newHeaderObj.set({});
        this.requiredToolsList.set([]);
        return {
            measurementType:            'A',
            planCode:                   this.riSetup().sampMthdDflt ?? "",
            aql:                        this.riSetup().aqlDflt ?? 0,
            inspectionLevel:            this.riSetup().inspLevelDflt ?? "",
            units2:                     this.riSetup().defUnits ?? "",
            classification:             "",
            firstarticle:               this.riSetup().inspTypeDflt == "F" ? "T" : "F",
            lotByLot:                   this.riSetup().inspTypeDflt == "L" ? "T" : "F",
            periodicInsp:               this.riSetup().inspTypeDflt == "P" ? "T" : "F",
            sourceInsp:                 "F",
            appliesToCertify:           "F",
            engineering:                this.riSetup().inspTypeDflt == "E" ? "T" : "F",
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
            critStatus:                 this.riSetup().reqCritApproval == "F" ? "A" : "W",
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
        this.viewOnly.set(viewOnly);
    }

    isViewOnly() {
        return this.viewOnly();
    }

    setRecordEdited(recordEdited: boolean) {
        this.recordEdited.set(recordEdited);
    }

    isRecordEdited() {
        return this.recordEdited();
    }

    setNewRecord(newRecord: boolean) {
        this.newRecord.set(newRecord);
    }

    isNewRecord() {
        return this.newRecord();
    }

    clearQueryData(){
        this.queryData.set({
            active: true,
            usingChildren: false,
        });
        this.copyWizQuery.set({});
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
