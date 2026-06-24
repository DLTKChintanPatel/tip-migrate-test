import { Injectable, signal, computed } from "@angular/core";
import { EventQueueService } from "../../appEvent/event.queue.service";
import { ApqPwadmin } from "src/sm_client/app/common/dataservice/domain/apqPwadmin.model";
import { ApqRecord } from "src/sm_client/app/common/dataservice/domain/apqRecord.model";
import { ApqTaskPlan } from "src/sm_client/app/common/dataservice/domain/apqTaskPlan.model";
import { ApqTypeHist } from "src/sm_client/app/common/dataservice/domain/apqTypeHist.model";
import { GCategory } from "src/sm_client/app/common/dataservice/domain/gCategory.model";
import { AdvProductQualityResponseDTO } from "src/sm_client/app/common/dataservice/dto/advProductQualityResponseDTO.model";
import { ApqAdditionalInfoDTO } from "src/sm_client/app/common/dataservice/dto/apqAdditionalInfoDTO.model";
import { ApqListResultDTO } from "src/sm_client/app/common/dataservice/dto/apqListResultDTO.model";
import { dateToFrmtDateDetailedWithoutAmPm } from "../../utils/dateUtils";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { ApqProcessQueryParams } from "./apqList/apqList.component";
import { DomainInterface } from "../../interfaces/domain.interface";

export type APQDomainEvents = "CREATE_APQ" | "SAVE_APQ" | "APQ_RECORD_CHANGED" | "MAKE_SCREEN_VIEW_ONLY"| "PROCESS_TO_NEXT_STATUS" | "RECORD_REFRESHED";

export type ApqProcessHeaderInfo = {
    apqnumber?: string,
    apqStatus?: string,
    apqWhoResp?: string,
    apqsn?: number,
    apqRev?: string,
    revision?: number,
    whoModified?: string,
    dateModified?: string,
    apqSupplier?: string,
    siteCode?: string,
    businessUnit?: string,
    apqPn?: string,
    partDescription?: string,
    dueDate?: string,
    apqExtension?: string,
    hasTaskPlan?: boolean,
    taskPlanData?: ApqTaskPlan[]
}

export interface ApqData extends Omit<AdvProductQualityResponseDTO, "apqRecord"> {
    apqRecord?: ExtendedApqRecord,
    isViewOnly?: boolean
}

export type ApqDateTypeKeys = 'apqDateCreat'|'dateModified'|'dueDate'|'apqExtension'|'dateRiskCompleted'|'processDateWp'|'processDateAppr'|'processDateWcl'|'processDateCls'|'nextEscDate'

export interface ExtendedApqRecord extends Omit<ApqRecord, ApqDateTypeKeys>, ApqAdditionalInfoDTO {
    'apqDateCreat'?: Date | string;
    'dateModified'?: Date | string;
    'dueDate'?: Date | string;
    'apqExtension'?: Date | string;
    'dateRiskCompleted'?: Date | string;
    'processDateWp'?: Date | string;
    'processDateAppr'?: Date | string;
    'processDateWcl'?: Date | string;
    'processDateCls'?: Date | string;
    'nextEscDate'?: Date | string;
}

export type RecordSubscriptions = {
    topicSn?: number,
    scope?: any
}

@Injectable({
    providedIn: "root"
})
export class AdvProductQualityDomain extends EventQueueService<APQDomainEvents,any> implements DomainInterface{
    userData: any;

    // Signal-based reactive properties
    readonly currentGridResults = signal<ApqListResultDTO[]>([]);
    readonly originalApqGridData = signal<ApqListResultDTO[]>([]);
    readonly selectedApqListRow = signal<ApqListResultDTO | null>(null);
    readonly allSelectedApqListRows = signal<ApqListResultDTO[]>([]);
    readonly currentApqRecordIndex = signal<number>(0);
    readonly isApqCreating = signal<boolean>(false);
    readonly isApqUpdating = signal<boolean>(false);
    readonly headerInfo = signal<ApqProcessHeaderInfo>({});
    readonly originalCurrentSelectedRow = signal<ApqListResultDTO | null>(null);
    readonly apqPwadmin = signal<ApqPwadmin | null>(null);
    readonly lockedSnInCurrentSession = signal<number>(0);
    readonly currentRecordLockedByOther = signal<boolean>(false);
    readonly recordLockStatusMessage = signal<string>('');
    readonly apqData = signal<ApqData>({});
    readonly categoryList = signal<GCategory[]>([]);
    readonly riskAssessmentLevelList = signal<string[]>([]);
    readonly processEnabled = signal<boolean>(false);
    readonly userHasEditAccess = signal<boolean>(false);
    readonly subscribedRecords = signal<RecordSubscriptions[]>([]);
    readonly showTaskPlanningDetail = signal<boolean>(false);
    readonly apqTaskPlanGridData = signal<ApqTaskPlan[]>([]);
    readonly isRecordRefreshing = signal<boolean>(false);

    // Non-reactive properties (keep as-is)
    addCol: any;
    query: ApqProcessQueryParams;
    qfQuery: ApqProcessQueryParams;
    currentTab: string;
    allAttachmentBarSettings: any[];
    allAttachmentBarComponents: TipAttachmentBarComponent[] = [];
    lockedByOther: any;
    supplierRestrictionObj: any;
    defaultContacts: any[];

    // Computed signal for process enabled status
    readonly canProcess = computed(() =>
        this.processEnabled() && !this.lockedByOther
    );

    constructor () {
        super();
        this.userData = {};
        this.query = null;
        this.currentTab = "";
        this.defaultContacts = [];
        this.clear ();
    }

    onBusinessUnitUpdated(userData: any) {
        this.setUserData(userData)
    }

    setUserData(userData: any) {
        this.userData = userData;
    }

    shouldClear(userData: any): boolean {
        return (userData && this.userData && this.userData.businessUnit !== userData.businessUnit)
    }

    clear () {
        this.apqPwadmin.set(null);
        this.apqData.set({});
        this.processEnabled.set(false);
        this.userHasEditAccess.set(false);
        this.subscribedRecords.set([]);
        this.showTaskPlanningDetail.set(false);
        this.apqTaskPlanGridData.set([]);
        this.allAttachmentBarSettings = [];
    }

    getProcessEnabled (): boolean {
        return this.processEnabled() && !this.lockedByOther;
    }

    setProcessEnabled ( processEnabled: boolean ): void {
        this.processEnabled.set(processEnabled);
    }

    setApqRecord ( apqRecord: ExtendedApqRecord ): void {
        this.apqData.update(data => ({ ...data, apqRecord: apqRecord }));
    }

    getApqRecord (): ExtendedApqRecord {
        return this.apqData().apqRecord;
    }

    setApqData ( result: ApqData ): void {
        // Always emit a fresh reference so OnPush consumers re-render even when
        // a caller hands back the same object returned from apqData().
        this.apqData.set(result ? { ...result } : result);
    }

    getApqData (): ApqData {
        return this.apqData();
    }

    setApqType ( apqType: ApqTypeHist ): void {
        this.apqData.update(data => ({ ...data, apqType: apqType }));
    }

    getApqType (): ApqTypeHist {
        return this.apqData().apqType;
    }

    setIsApqRecordViewOnly ( isViewOnly: boolean ): void {
        this.apqData.update(data => ({ ...data, isViewOnly: isViewOnly }));
    }

    isApqRecordViewOnly (): boolean {
        return this.apqData().isViewOnly;
    }

    setApqRecordAdditionalInfo ( additionalInfo: ApqAdditionalInfoDTO ): void {
        this.apqData.update(data => ({ ...data, additionalInfo: additionalInfo }));
    }

    getApqRecordAdditionalInfo (): ApqAdditionalInfoDTO {
        return this.apqData().additionalInfo;
    }

    setIsApqCreating(value: boolean): void {
        this.isApqCreating.set(value);
    }

    setIsApqUpdating(value: boolean): void {
        this.isApqUpdating.set(value);
    }

    setSelectedListRow(apqRecord: ApqListResultDTO): void {
        this.selectedApqListRow.set(apqRecord);
    }

    getSelectedListRow(): ApqListResultDTO | null {
        return this.selectedApqListRow();
    }

    setHeaderInfo(rowData: ExtendedApqRecord | ApqProcessHeaderInfo): void {
        if ( rowData ) {
            this.headerInfo.set({
                apqnumber: rowData.apqnumber,
                apqStatus: rowData.apqStatus,
                apqWhoResp: rowData.apqWhoResp,
                apqsn: rowData.apqsn,
                apqRev: rowData.apqRev,
                revision: rowData.revision,
                whoModified: rowData.whoModified,
                dateModified: dateToFrmtDateDetailedWithoutAmPm(rowData.dateModified),
                apqSupplier: rowData.apqSupplier,
                siteCode: rowData.siteCode,
                businessUnit: rowData.businessUnit,
                apqPn: rowData.apqPn,
                partDescription: rowData.partDescription,
                dueDate: dateToFrmtDateDetailedWithoutAmPm(rowData.dueDate),
                apqExtension: dateToFrmtDateDetailedWithoutAmPm(rowData.apqExtension),
                hasTaskPlan: this.headerInfo().hasTaskPlan,
                taskPlanData: this.headerInfo().taskPlanData
            });
        } else {
            this.clearHeaderInfo();
        }
    }

    clearHeaderInfo(): void {
        this.headerInfo.set({
            apqnumber: null,
            apqStatus: null,
            apqWhoResp: null,
            apqsn: null,
            apqRev: null,
            revision: null,
            whoModified: null,
            dateModified: null,
            apqSupplier: null,
            siteCode: null,
            businessUnit: null,
            hasTaskPlan: false
        });
    }

    setOriginalCurrentSelectedRow(record: ApqListResultDTO): void {
        this.originalCurrentSelectedRow.set(record);
    }

    getCategoryList(): GCategory[] {
        return this.categoryList();
    }

    getRiskAssessmentLevelList(): string[] {
        return this.riskAssessmentLevelList();
    }

    updateDataForGanttChart(apqTaskPlanList: ApqTaskPlan[]): void {
        const sortedData = apqTaskPlanList ? apqTaskPlanList.sort((a, b) => (a.taskSequence > b.taskSequence) ? 1 : -1) : [];
        this.headerInfo.update(info => ({
            ...info,
            taskPlanData: sortedData,
            hasTaskPlan: sortedData.length > 0
        }));
    }
}
