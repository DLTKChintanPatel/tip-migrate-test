// LINT_TAG E199BF5218E83FCBE5C5296F3C687DD37C455B17711930006D6F5C5AAE0EAEE5
'use strict';
import $log from 'hlog';
import { Injectable } from "@angular/core";
import { EventQueueService } from "../../appEvent/event.queue.service";
import { SfeClock } from '../../common/dataservice/domain/sfeClock.model';
import { NonconformanceDTO } from '../../common/dataservice/dto/nonconformanceDTO.model';
import { NcPwadmin } from '../../common/dataservice/domain/ncPwadmin.model';
import { SnUpperLevel } from '../../common/dataservice/domain/snUpperLevel.model';
import { SnPwadmin } from '../../common/dataservice/domain/snPwadmin.model';
import { NcSQMListDTO } from '../../common/dataservice/dto/ncSQMListDTO.model';
import { QueryBuilderQueryType } from '../tipBasicComponents/query-builder/query-builder.types';
import { NcTypeExtDTO } from '../../common/dataservice/dto/ncTypeExtDTO.model';
import { TipSfeClockComponent } from '../common/tipSfeClockAngular/tipSfeClock.component';
import { NcProcessReport } from '../../common/dataservice/domain/ncProcessReport.model';
import { GetNcTypeToNcProcessReportTypeDTO } from '../../common/dataservice/dto/getNcTypeToNcProcessReportTypeDTO.model';
import { Nonconform } from '../../common/dataservice/domain/nonconform.model';
import { TipAttachmentBarComponent } from '../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { CaPwadmin } from '../../common/dataservice/domain/caPwadmin.model';
import { NclineD } from '../../common/dataservice/domain/nclineD.model';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { TipInfoDrilldownComponent } from '../common/tipInfoDrilldown/tipInfoDrilldown.component';
import { StepOrderFindFormComponent } from '../common/findFormAngular/stepOrderFindForm/stepOrderFindForm.component';
import { ExtendedNonconformanceDTO } from './nonconformanceCommon.controller';
import { SupplierRestrictionObj } from '../../types/tipBasicTypes';
import { NcWorkFlowHoldStatusPromptComponent } from '../tipCommonComponents/nc-work-flow-hold-status-prompt/nc-work-flow-hold-status-prompt.component';
import { ShopFloorExecutionDomain } from '../shopFloorExecution/shopFloorExecution.domain';
import { ShopFloorOperationInfo, ShopFloorWorkOrderItem } from '../shopFloorExecution/shopFloorExecution.types';
import lodash from 'lodash';
import { Popup5WhyComponent } from '../5WhyPopup/5WhyPopup.component';
import { popupOkClickType, TipPopupComponent } from '../tipBasicComponents/tip-popup/tip-popup.component';
import { PopupSetupResponseDTO } from '../../common/dataservice/dto/popupSetupResponseDTO.model';
import { SupplierContactDTO } from '../../common/dataservice/dto/supplierContactDTO.model';
import { GManufacturer } from '../../common/dataservice/domain/gManufacturer.model';
import { TipPaginatedGridStateInfo } from '../tipBasicComponents/grid/grid.types';
import { isObjectNullOrEmpty } from '../../utils/objectUtils';

export type NcDomainEvents = "NC_RECORD_CHANGED" | "NC_RECORD_SAVE" | "CANCEL_DATA_ACTION_HISTORY" | "NC_RECORD_PROCESS" | "NC_MODIFY_KEY_DATA_UPDATED" 
    | "CUSTOM_DATE_TIME_MODIFIED" | "UPDATE_STEP_NC_STATUS" | "SET_SCREEN_VIEW_ONLY" | "POP_UP_DATA_OK_CLICKED" | "RECORD_REFRESHED" | "POP_UP_DATA_CANCEL_CLICKED";

export type CreateTcModalRecord = {
    updateOption?: string;
    replaceSerialNumber?: string;
    replacePartNumber?: string;
    isFromUpdateTcModal?: boolean;
}
@Injectable({
    providedIn: "root"
})
export class NonconformanceDomain extends EventQueueService<NcDomainEvents, any> implements DomainInterface {
    ncResults: NcSQMListDTO[]; 
    ncData: ExtendedNonconformanceDTO;
    siState: string;
    ncType: NcTypeExtDTO; 
    isNcNonTraceble: boolean;
    isNcLotControlled: boolean;
    isNcSerialized: boolean;
    highestLetter: string; 
    isStateFromNcUIConfig: boolean;
    currentNcRecordIndex: number;
    currentGridResults: NcSQMListDTO[]; 
    selectedListRow: NcSQMListDTO;
    pwAdmin: NcPwadmin = {};
    processEnabled: boolean;
    reassignEnabled: boolean;
    lockedNcsn: number;
    modLinkList: string[];
    allSelectedListRows: NcSQMListDTO[]; 
    currentSelectedLetter: string; 
    currentSelectedLine: number; 
    ncTypeObject: NcTypeExtDTO;
    hasCaNumber: boolean;
    ncRecord: Nonconform;
    failedLinkedRecMessage: string;
    childNcNotSaved: boolean;
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    updateTcModalRecord: CreateTcModalRecord;
    dispositionNeedsToBeSaved: boolean;
    lockedByOther: boolean;
    userData: any;
    memoMap: Map<string, string>;
    ncProcessTypeList: NcProcessReport[];
    ncTypeToNcProcessReportList: GetNcTypeToNcProcessReportTypeDTO[];
    caPwAdmin: CaPwadmin;
    userHasEditAccess: boolean;
    startMs: number;
    previousState: string
    isShopFloorNc: boolean;
    externalCreateFlag: boolean;
    isNcUpdating: boolean;
    isNcCreating: boolean;
    isCustomDataLoading: boolean;
    userHasViewAccessNcType: boolean;
    relatedNcTypeAllowsEdit: boolean;
    supplierRestrictionObj: SupplierRestrictionObj;
    isNcCreateInit: boolean;
    ncTypeModified: boolean;
    recordLockStatusMessage: string;
    externalDomain: ShopFloorExecutionDomain; 
    dispositionManagerDispositionChanged: boolean;
    sfeWorkOrder: ShopFloorWorkOrderItem;
    sfeOperation: ShopFloorOperationInfo;
    sfeClockState: SfeClock;
    stateToReturn: string;
    previousStateToReturn: string = null;
    popupCodeSetupData: PopupSetupResponseDTO;
    manufactuerList: GManufacturer[];
    parentncsn: number;
    ncRecordSaved: Nonconform;
    isNcHoldOrRelUpdating: boolean;
    assignedSerialListForTcUpdate: string[];
    upperLevelsForTcUpdate: SnUpperLevel[];
    currentUpperLevelForTcUpdate: SnUpperLevel;
    subAssyPartNumberForTcUpdate: string;
    subAssySerialNumberForTcUpdate: string;
    currentIndexOfSerialForTcUpdate: number;
    updateTcModalOpened: boolean;
    updateConfigFromModalPromise: () => void;
    updateNcType: () => void;
    TC_EXISTS_FOR_THIS_LL_PART_NUMBER_SERIAL_NUMBER_COMBINATION_LABEL: string;
    REMOVE_LL_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL: string;
    REMOVE_AND_REPLACE_LL_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL: string;
    REMOVE_AND_REPLACE_LL_PART_NUMBER_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL: string;
    snPwAdmin: SnPwadmin;
    listGridLoadModule: string;
    showLine: boolean;
    lastQuery: QueryBuilderQueryType;
    qfQuery: QueryBuilderQueryType;
    ncDispositionHidden: boolean;
    tipSfeClockComponent = new LazyLoadedChildHelper<TipSfeClockComponent>();
    ncLineItemSaved: NclineD;
    ncDataSaved: NonconformanceDTO;
    savedOvrWriteTaskPlan: boolean;
    parentNcData: Nonconform;
    fromPartSerialModal: boolean = false;
    partSerialModalParentNc: number;
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    stepOrderFindForm = new LazyLoadedChildHelper<StepOrderFindFormComponent>();
    ncWorkFlowStatus = new LazyLoadedChildHelper<NcWorkFlowHoldStatusPromptComponent>();
    popup5WhyComponent = new LazyLoadedChildHelper<Popup5WhyComponent>();
    tipPopupComponent = new LazyLoadedChildHelper<TipPopupComponent>();
	firstLetterAdded: boolean;
	addedNewLine: boolean;
    stepOrderOkClick: Function;
    topicSubscribers: any[] = [];
    displayLabelID: {
        "supplier":     string;
        "siteCode":     string;
        "manufacturer": string;
        "location":     string;
        "factoryCode":  string;
        "programCode":  string;
        "wdsProject":   string;
        "contract":     string;
        "poNumber":     string;
        "partFamily":   string;
        "partRevision": string;
        "lotResult":    string 
    };
    headerInfo: {
        revision?: number;
        ncStatus?: string;
        ncType?: string;
        ncTypeRev?: number;
        whoModified?: string;
        dateModified?: string;
        ncWhoResp?: string;
        ncSupplier?: string;
        siteCode?: string;
        businessUnit?: string;
        modLinkFrom?: string;
        ncnumber?: string;
        ncsn?: number;
        ncSubscriptionNcsn?: number;
        keyDataNcsn?: number;
        ncRev?: string;
        ncQtyNc?: number;
        ncRecNum?: string;
        ncPn?: string;
        workOrder?: string;
    };
    lineItemUpdated: boolean;
    ignoreUrl: boolean;
    saveDispositionCalled: boolean;
    isDoneButtonClicked: boolean;
    gridSettings: any;
    parentStateToReturn: string;
    modLinkNc: string;
    isHistoryModalOpen: boolean;
    popupOkClickedData: popupOkClickType;
    defaultContacts: SupplierContactDTO[];
    isRecordRefreshing: boolean = false;
	
	isPivotGridUpdated?: boolean;
	gridStateInfo?: TipPaginatedGridStateInfo;
    ncListForDownload: NcSQMListDTO[];
    copyNcTaskPlan: boolean = false;
    childNcSaved: boolean = false;

    constructor () {
        super();
        this.isStateFromNcUIConfig = false;
        this.modLinkList = [ 'NC', 'CH', 'RI', 'IP' ];
        this.displayLabelID  = {
            "supplier":     'SUPPLIER',
            "siteCode":     'SITE_CODE',
            "manufacturer": 'MANUFACTURER',
            "location":     'LOCATION_CODE',
            "factoryCode":  'FACTORY_CODE',
            "programCode":  'PROGRAM_CODE',
            "wdsProject":   'PROJECT',
            "contract":     'CONTRACT',
            "poNumber":     'PO_NUMBER',
            "partFamily":   'PART_FAMILY',
            "partRevision": 'PART_REVISION',
            "lotResult":    'INSPECTORS_REMARKS'
        };
        this.clear();
    }
    
    onBusinessUnitUpdated(userData: any): void {
        this.setUserData(userData)
    }

    setUserData(userData: any): void {
        this.userData = userData;
    }   

    shouldClear(userData: any): boolean {
        return (userData && this.userData && this.userData.businessUnit !== userData.businessUnit)
    }

    clearSelectedData() {
        this.headerInfo = {};
        this.ncData = {};
        this.ncRecord = {};
        this.isNcNonTraceble = false;
        this.isNcLotControlled = false;
        this.isNcSerialized = false;
        this.highestLetter = '';
        this.currentSelectedLetter = "";
        this.currentSelectedLine = -1;
        this.ncType = {};
		this.selectedListRow = {};

    }

    clear(): void {
        this.clearSelectedData();
        this.ncResults = [];
        this.siState = null;
        this.ncTypeObject = null;
        this.failedLinkedRecMessage = "";
        this.hasCaNumber = false;
        this.childNcNotSaved = false;
        this.allAttachmentBarComponents = [];
        this.updateTcModalRecord = {};
        this.currentNcRecordIndex = 0;
        this.currentGridResults = [];
        this.selectedListRow = null;
        this.processEnabled = false;
        this.reassignEnabled = false;
        this.lockedNcsn = 0;
        this.allSelectedListRows = [];
        this.dispositionNeedsToBeSaved = false;
        this.ncDispositionHidden = false;
        this.isHistoryModalOpen = false;
        this.clearMemoText();
        this.defaultContacts = [];
		this.initGridStateInfo();
	    this.childNcSaved = false;
    }

	initGridStateInfo() {
		const listQueryInitiated = this.gridStateInfo?.listQueryInitiated ?? false;

		if (!this.gridStateInfo || !this.gridStateInfo.shouldUpdateSelectionOnNextLoad 
				|| !this.previousState?.includes('nonconformance') || isObjectNullOrEmpty(this.lastQuery)) {
			this.gridStateInfo = {};
			this.gridStateInfo.selectedRowIndexesInPage = new Map<number, number[]>();
			this.gridStateInfo.pageData = new Map<number, any[]>();
			this.gridStateInfo.allSelectedRows = [];
			this.gridStateInfo.listQueryInitiated = listQueryInitiated;
    	}
    }

    setPwAdmin (pwadmin: NcPwadmin): void {
        this.pwAdmin = pwadmin;
    }

    getPwAdmin(): NcPwadmin {
        return this.pwAdmin;
    }

    setCurrentGridResults(results: NcSQMListDTO[]): void {
        this.currentGridResults = results;
    }

    getCurrentGridResults(): NcSQMListDTO[] {
        return this.currentGridResults;
    }

    getSelectedListRow(): NcSQMListDTO {
        return this.selectedListRow;
    }

    setSelectedListRow(selectedListRow: any): void {
        this.selectedListRow = selectedListRow;
		this.gridStateInfo.selectedHeaderRowIndex = this.currentNcRecordIndex;
    }

    setNcList(ncList: NcSQMListDTO[]): void {
        this.ncResults = ncList;
    }

    getNcList(): NcSQMListDTO[] {
        return this.ncResults;
    }

    setNcData (result: ExtendedNonconformanceDTO): void {
        let notUpdateViews = lodash.get(this,"ncData.ncRecord.notUpdateViews",null);
        if (notUpdateViews && result && result.ncRecord) {
            result.ncRecord.notUpdateViews = true;
        }
        this.ncData = result;
    }

    getNcData(): ExtendedNonconformanceDTO {
        return this.ncData;
    }

    setSiStateData(result: string): void {
        this.siState = result;
    }

    getSiStateData(): string {
        return this.siState;
    }

    setNcType(type: NcTypeExtDTO): void {
        this.ncType = type;
    }

    getNcType(): NcTypeExtDTO {
        return this.ncType;
    }

    setIsStateFromNcUIConfig(value: boolean): void {
        this.isStateFromNcUIConfig = value;
    }

    getIsStateFromNcUIConfig(): boolean {
        return this.isStateFromNcUIConfig;
    }

    setIsNcSerialized(isNcSerialized: boolean): void {
        this.isNcSerialized = isNcSerialized;
    }

    getIsNcSerialized(): boolean {
        return this.isNcSerialized;
    }

    setIsNcLotControlled(isNcLotControlled: boolean): void {
        this.isNcLotControlled = isNcLotControlled;
    }

    getIsNcLotControlled(): boolean {
        return this.isNcLotControlled;
    }

    setIsNcNonTraceble(isNcNonTraceble: boolean): void {
        this.isNcNonTraceble = isNcNonTraceble;
    }

    getIsNcNonTraceble(): boolean {
        return this.isNcNonTraceble;
    }

    setHighestLetter(highestLetter: string): void {
        this.highestLetter = highestLetter;
    }

    getHighestLetter(): string {
        return this.highestLetter;
    }

    getMemoText(keyString: string|number): string {
        if (!this.memoMap) {
            this.memoMap = new Map();
            $log.info("new memoMap");
        }
        let retval = null;
        if (this.memoMap.has(keyString.toString())) {
            $log.info("getMemoText: ", this.memoMap);
            retval = this.memoMap.get(keyString.toString());
        }
        $log.info("getMemoText retval: ", retval);
        return retval;
    }

    setMemoText(keyString: string|number, keyValue: string): void {
        if (!this.memoMap) {
            this.memoMap = new Map();
            $log.info("new memoMap");
        }
        $log.info("setMemoText: ", keyString, keyValue);
        this.memoMap.set( keyString.toString(), keyValue );
        $log.info("setMemoText: ", this.memoMap);
    }

    clearMemoText(): void {
        if (!this.memoMap) {
            this.memoMap = new Map();
            $log.info("new memoMap");
        }
        $log.info("clearMemoText");
        this.memoMap.clear();
    }

    getProcessEnabled(): boolean {
        return (this.processEnabled && !this.isNCOnHold() && this.ncData && !this.lockedByOther);
    }

    isCreateCAEnabled(): boolean {
        return (
            (!this.isNCOnHold() &&
            !this.lockedByOther &&
            this.getNcData() &&
            this.getNcData().ncRecord &&
            (this.getNcData().ncRecord.ncStatus != 'CLS' || (this.pwAdmin && this.pwAdmin.alwEditWoRevCls == 'T' && this.getNcData().ncRecord.ncStatus == 'CLS')) &&
            this.caPwAdmin &&
            this.caPwAdmin.allowDocumentCreation == 'T' &&
            this.ncData && this.ncData.ncTypeObject && this.ncData.ncTypeObject.usingCaTrace == 'T' &&
            this.ncData.nclines && this.ncData.nclines.length > 0) ? true : false);
    }

    setProcessEnabled(processEnabled: boolean): void {
        this.processEnabled = processEnabled;
    }

    getReassignEnabled(): boolean {
        return (!this.isNCOnHold() &&
            this.getNcData() &&
            this.getNcData().ncRecord &&
            this.getNcData().ncRecord.ncStatus != 'CLS' &&
            this.getNcData().ncRecord.ncStatus != 'VD' &&
            !this.lockedByOther &&
            this.pwAdmin.alwReassign == 'T');
    }

    isNCOnHold(): boolean {
        return ((this.ncData && this.ncData.ncHoldRel && this.ncData.ncHoldRel.isOnHold == 'T') ? true : false);
    }

    setReassignEnabled(reassignEnabled: boolean): void {
        this.reassignEnabled = reassignEnabled;
    }

    objectIsEmpty(obj: any): boolean {
        return (!obj || Object.keys(obj).length <= 0);
    }

    isTabDisabled(tabName: string): boolean {
        let flg = false;
        if ("ncCauseCorrectiveAction" == tabName) {
            flg = !this.objectIsEmpty(this.ncTypeObject) && this.ncTypeObject.activateNca == "F";
        } else if ("ncDisposition" == tabName) {
            flg = !this.objectIsEmpty(this.ncTypeObject) && this.ncTypeObject.activateDis == "F";
        } else if ("ncApprovals" == tabName) {
            flg = !this.objectIsEmpty(this.ncTypeObject) && this.ncTypeObject.activateApp == "F";
        } else if ("ncClosure" == tabName) {
            flg = !this.objectIsEmpty(this.ncTypeObject) && this.ncTypeObject.activateCls == "F";
        }
        return flg;
    }

    clearProcessReportTypeLists(): void {
        this.ncProcessTypeList = null;
        this.ncTypeToNcProcessReportList = null;
    }

    getGridSetting(): any {
        return this.gridSettings;
    }

    setGridSetting(gridSetting): void {
        this.gridSettings = gridSetting;
    }

	getListGridCurrentPageResults(): NcSQMListDTO[] {
		if (this.gridStateInfo.pageData?.has(this.gridStateInfo.currentPageIndex)) {
			return this.gridStateInfo.pageData.get(this.gridStateInfo.currentPageIndex);
		} else {
			return [];
		}
	}

	getListGridHeaderPageResults(): NcSQMListDTO[] {
		if (this.gridStateInfo.pageData?.has(this.gridStateInfo.selectedHeaderRowPageIndex)) {
			return this.gridStateInfo.pageData.get(this.gridStateInfo.selectedHeaderRowPageIndex);
		} else {
			return [];
		}
	}

	getCurrentPageSelectedRowsData(): NcSQMListDTO[] {
		const currentPageIndex = this.gridStateInfo.currentPageIndex;
		const currentPageData = this.gridStateInfo.pageData?.has(currentPageIndex) ? this.gridStateInfo.pageData.get(currentPageIndex) : [];
		const selectedRowIndexes = this.gridStateInfo.selectedRowIndexesInPage?.has(currentPageIndex) ? this.gridStateInfo.selectedRowIndexesInPage.get(currentPageIndex) : [];

		const selectedRowsData = [];
		currentPageData.forEach((data, index) => {
			if(selectedRowIndexes.includes(index)) {
				selectedRowsData.push(data);
			}
		});

		return selectedRowsData;
	}

	updateHeaderRowSelectedIndex(): void {
		if (this.gridStateInfo.selectedHeaderRowIndex != null || !this.gridStateInfo.pageData.has(this.gridStateInfo.selectedHeaderRowPageIndex)) {
			return;
		}

		const pageData = this.getListGridHeaderPageResults(); 
		const selectedRow = pageData[this.gridStateInfo.selectedHeaderRowIndex];

		if (this.selectedListRow.ncsn !== selectedRow.ncsn) {
			const selectedIndex = pageData.findIndex(data => data.ncsn === this.selectedListRow.ncsn);
			if(selectedIndex != -1) {
				this.gridStateInfo.selectedHeaderRowIndex = selectedIndex;
			}
		}
	}

	getHeaderPageRowCount(): number {
		if (this.gridStateInfo.selectedHeaderRowPageIndex == null) {
			return 0;
		} else if (this.gridStateInfo.pageData?.has(this.gridStateInfo.selectedHeaderRowPageIndex)) {
			return this.gridStateInfo.pageData.get(this.gridStateInfo.selectedHeaderRowPageIndex).length;
		} else {
			return 0;
		}
	}
}

export default NonconformanceDomain;
