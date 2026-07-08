'use strict';
import { Injectable, signal } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { CustomTabInfoListSettings, GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { IpCriteria } from 'src/sm_client/app/common/dataservice/domain/ipCriteria.model';
import * as lodash from 'lodash';
import { CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import { CustomElementDTO } from 'src/sm_client/app/common/dataservice/dto/customElementDTO.model';
import { IpCritRequiredTools } from 'src/sm_client/app/common/dataservice/domain/ipCritRequiredTools.model';
import { IpSetup } from 'src/sm_client/app/common/dataservice/domain/ipSetup.model';
import { IpPwadmin } from 'src/sm_client/app/common/dataservice/domain/ipPwadmin.model';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type SpecificCriteriaDomainEventTypes = DomainEventTypes | "COPY_HEADER";

@Injectable({
  providedIn: 'root',
})
export class SpecificCriteriaDomain extends EventQueueService<SpecificCriteriaDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<IpCriteria, SpecificCriteriaDomainEventTypes> {
    // Regular properties (non-reactive)
    userData: SpecificCriteriaQueryData;
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    customTabSettings: CustomTabInfoListSettings;
    segmentRecord: CustomElementDTO;
    userAcceptedWarnings: string[];
    workInstructions: any;

    // Interface-required properties (CodeMaintenanceDomainInterface)
    originalGridData: IpCriteria[] = []; // Backward compatibility - delegates to signal

    // Signal properties (reactive)
    originalGridDataSignal = signal<IpCriteria[]>([]); // Actual signal storage
    partNumberMRUValues = signal<string[]>([]);
    customerNumberMRUValues = signal<string[]>([]);
    queryData = signal<SpecificCriteriaQueryData>({});
    siteCodeList = signal<string[]>([]);
    currentRecordIndex = signal<number>(0);
    currentGridResults = signal<IpCriteria[]>([]);
    currentSelectedRecord = signal<IpCriteria>({});
    record = signal<IpCriteria>({});
    newRecord = signal<boolean>(false);
    viewOnly = signal<boolean>(false);
    recordEdited = signal<boolean>(false);
    memoText = signal<string>('');
    memoTextEdited = signal<boolean>(false);
    disableCopyHeader = signal<boolean>(true);
    requiredToolsList = signal<IpCritRequiredTools[]>([]);
    copycurrentSelectedRecord = signal<IpCriteria>({});
    requiredToolChanged = signal<boolean>(false);
    ipSetup = signal<IpSetup>({});
    ipPwadmin = signal<IpPwadmin>({});
    copyWizQuery = signal<SpecificCriteriaCopyWizardData>({});
    newHeaderObj = signal<SpecificCriteriaCopyWizardData>({});
    customDataEdited = signal<boolean>(false);
    charDimPropertiesChanged = signal<boolean>(false);
    charDimProperties = signal<{ dimXMax?: string; dimXMin?: string; dimYMax?: string; dimYMin?: string; }>({});
    focusId = signal<string>('');
    isCritCreated = signal<boolean>(false);
    newSpecCritList = signal<IpCriteria[]>([]);
    savedDataWarningMsgs = signal<string[][]>([]);
    fromWorkInstruction = signal<boolean>(false);
    fromWorkInstructionRouting = signal<boolean>(false);

    constructor () {
        super();
        this.buIndependent = false;
        if(this.fromWorkInstruction()){
            this.menuAccessKey = 'SFEfrmSfeWorkInstructions822';
        }else{
            this.menuAccessKey = 'IPfrmIpCriteria121';
        }
        this.customTabSettings = this.getTabSettings();
        this.tabInfoList = GenericCodeMaintenanceUtils.getCustomTabInfoList("/app/specificcriteria", this.customTabSettings);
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
                title:  'SPECIFIC_CRITERIA_REVIEW_APPROVAL',
                url:    'review',
                name:   'review',
            },
            {
                title:  'CRITERIA_USAGE',
                url:    'usage',
                name:   'usage',
            }]
    }

    updateTabInfo() {
        if (this.fromWorkInstruction()) {
            if (this.fromWorkInstructionRouting()) {
                this.tabInfoList = this.getTabInfoForWorkInstruction("/app/workinstruction/workinstructionsteprelation/workinstructionstepspecificcriteria/workinstructionstepspeccrit");
            } else {
                this.tabInfoList = this.getTabInfoForWorkInstruction("/app/workinstruction/workordersteprelation/workorderstepspecificcriteria/workorderstepspeccrit");
            }
        } else {
            this.tabInfoList = GenericCodeMaintenanceUtils.getCustomTabInfoList("/app/specificcriteria", this.customTabSettings);
        }
    }

    getTabInfoForWorkInstruction(baseUrl: string): TabInfo[] {
        return [
            {
                title:  'LIST',
                url:    baseUrl + 'list',
                name:   CODE_MAINTENANCE_TABS.LIST,
            },
            {
                title:  'SPECIFIC_CRITERIA',
                url:    baseUrl + 'formview',
                name:   CODE_MAINTENANCE_TABS.FORM_VIEW,
            },
            {
                title:  'SPECIFIC_CRITERIA_REVIEW_APPROVAL',
                url:    baseUrl + 'review',
                name:   'review',
            },
            {
                title:  'CRITERIA_USAGE',
                url:    baseUrl + 'usage',
                name:   'usage',
            }
        ]
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {
        this.clearQueryData();
        this.recordEdited.set(false);
        this.newRecord.set(false);
        this.fromWorkInstruction.set(false);
        this.originalGridData = [];
        this.originalGridDataSignal.set([]);
        this.currentGridResults.set([]);
        this.record.set({});
        this.copyWizQuery.set({});
        this.newHeaderObj.set({});
        this.charDimProperties.set({});
        this.fromWorkInstructionRouting.set(false);
        this.ipPwadmin.set({});
        this.ipSetup.set({});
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

    setOriginalGridData(originalGridData: IpCriteria[]) {
        this.originalGridData = originalGridData;
        this.originalGridDataSignal.set(originalGridData);
        this.currentGridResults.set(originalGridData);
    }

    setCurrentGridResults(currentGridResults: IpCriteria[]) {
        this.currentGridResults.set(currentGridResults);
    }

    setCurrentSelectedRecord(currentSelectedRecord: IpCriteria) {
        if (isNullOrUndefined(currentSelectedRecord)) {
            currentSelectedRecord  = {};
        }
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

    getNewRecord(userData: any): IpCriteria {
        this.copyWizQuery.set({});
        this.newHeaderObj.set({});
        this.requiredToolsList.set([]);
        return {
            critCode:                   '',
            critDesc:                   '',
            skillLevel:                 '',
            partNumber:                 '',
            instMtsn:                   0,
            measurementType:            'A',
            planCode:                   this.ipSetup().sampMthdDflt ? this.ipSetup().sampMthdDflt : "",
            aql:                        this.ipSetup().aqlDflt ? this.ipSetup().aqlDflt: 0,
            inspectionLevel:            this.ipSetup().inspLevelDflt ? this.ipSetup().inspLevelDflt : "",
            units2:                     this.ipSetup().defUnits ? this.ipSetup().defUnits : "",
            classification:             this.ipSetup().dfltClassification ? this.ipSetup().dfltClassification : "",
            firstarticle:               this.ipSetup().dfltFirstarticle == "T" ? "T" : "F",
            lotByLot:                   this.ipSetup().dfltLotByLot == "T" ? "T" : "F",
            rework:                     this.ipSetup().dfltRework == "T" ? "T" : "F",
            engineering:                this.ipSetup().dfltEngineering == "T" ? "T" : "F",
            processCode:                null,
            customerNumber:             userData.restrictCustomer ? userData.restrictCustomer : null,
            preloadQtyType:             "1",
            forceCompReplacementCount:  0,
            attachmentGrpViewable:      0,
            attachmentGrp:              0,
            attachmentGrpTemplate:      0,
            toolNumbersRequired:        "F",
            minimumNumberToolsRequired: 0,
            allowAttributeSpecs:        "F",
            requireRevision:            "F",
            isReviewTextRevised:        "F",
            prvntIfPriorCritIncmp:      "F",
            ipCriteriaPk:               0,
            critSn:                     0,
            measurementReq:             "F",
            periodType:                 "N",
            accountability:             "C",
            critStatus:                 this.getCritStatusBasedOnParams(),
            toleranceType:              "T",
            dateExpires:                null,
            spcCritSn:                  null,
            businessUnit:               userData.businessUnit,
            machineCapable:             "F",
            machineDataRetrievalMethod: "S",
            validateAlphanumVal:        "F",
            alphaNumericTarget:         null,
            configurationReportable:    "F",
            critDate:                   null,
        };
    }

    getCritStatusBasedOnParams () {
        let critStatus = "";
        if ( this.ipSetup().reqCritApproval == "F" ) {
            critStatus = "A";
        } else {
            if ( this.ipSetup().reqNewCritReadyAppr == "F" ) {
                critStatus = "W";
            } else {
                critStatus = "N";
            }
        }
        return critStatus;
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
            prvntIfPriorCritIncmp: undefined,
            revisionRequired: undefined,
            approved: undefined,
            completed: undefined,
        });
        this.userData = {
            active: true,
            usingChildren: false,
            prvntIfPriorCritIncmp: undefined,
            revisionRequired: undefined,
            approved: undefined,
            completed: undefined,
        };
        this.copyWizQuery.set({});
    }

}

interface SpecificCriteriaQueryData {
    active?: boolean;
    usingChildren?: boolean;
    critCode?: string;
    criteriaStatus?: string;
    operationCode?: string;
    stepOrderSub?: number;
    partNumber?: string;
    defectLocation?: string;
    customer?: string;
    revisedBy?: string;
    prvntIfPriorCritIncmp?: boolean;
    skillLevel?: string;
    stepOrder?: number;
    processCode?: string;
    partRevision?: string;
    refrenceLocation?: string;
    dateRevised?: string;
    accountability?: string;
    revisionRequired?: boolean;
    dateApproved?: string;
    dateCompleted?: string;
    approved?: boolean;
    deviceId?: string;
    critStatus?: string;
    approvedBy?: string;
    completedBy?: string;
    completed?: boolean;
}

interface SpecificCriteriaCopyWizardData {
    critCode?: string;
    operationCode?: string;
    stepOrder?: number;
    stepOrderSub?: number;
    partNumber?: string;
    partRevision?: string;
    processCode?: string;
}
