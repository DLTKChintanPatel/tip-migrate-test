import $log from 'hlog';
import lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { AuditProcessCommonController } from "./auditProcessCommon.controller";
import { AuditProcessDomain } from "./auditProcess.domain";
import { AuditProcessService } from "./auditProcess.service";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { hideModal, showModal } from '../../utils/htmlComponentUtils';
import { firstValueFrom } from '../../utils/observableUtils';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { TipInfoDrilldownComponent } from '../common/tipInfoDrilldown/tipInfoDrilldown.component';
import { GridComponent, gridDoubleClick } from '../tipBasicComponents/grid/grid.component';
import { TipAuditTrailComponent } from '../tipProcessComponents/tip-audit-trail/tip-audit-trail.component';
import { TipDownloadFileComponent } from './../tipBasicComponents/tip-download-file/tip-download-file.component';
import { TipEmailReportComponent } from './../tipBasicComponents/tip-email-report/tip-email-report.component';
import { NotificationService } from '../../common/notification/notification.service';
import { AuditListResponseDTO } from '../../common/dataservice/dto/auditListResponseDTO.model';
import { TipGridConfig } from '../tipBasicComponents/grid/grid.types';
import { AmType } from '../../common/dataservice/domain/amType.model';
import { TipAttachmentBarComponent } from '../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { AmDeleteScheduledAuditRequestDTO } from '../../common/dataservice/dto/amDeleteScheduledAuditRequestDTO.model';
import { AmReactivateScheduledAuditRequestDTO } from '../../common/dataservice/dto/amReactivateScheduledAuditRequestDTO.model';
import { AuditSchedulingTypeRequestDTO } from '../../common/dataservice/dto/auditSchedulingTypeRequestDTO.model';
import { AmReverseAuditRequestDTO } from '../../common/dataservice/dto/amReverseAuditRequestDTO.model';
import { AmTypeUpdateSaveRequestDTO } from '../../common/dataservice/dto/amTypeUpdateSaveRequestDTO.model';
import { AmReportRequestDTO } from '../../common/dataservice/dto/amReportRequestDTO.model';
import { copyLinkToClipboard } from '../../utils/clipboardUtils';
import { auditIdentificationState } from './auditIdentification/auditIdentification.state';
import { AuditListResultDTO } from '../../common/dataservice/dto/auditListResultDTO.model';
import { ClipboardLinkParamsType } from '../../utils/utilTypes';
import { isNullOrUndefined } from '@uirouter/core';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../common/enums-angular';
import { GridHelper } from '../tipBasicComponents/grid/gridHelper.util';
import { AuditListComponent } from './auditList/auditList.component';
import { QueryBuilderQueryType, QuerySourceType } from '../tipBasicComponents/query-builder/query-builder.types';
import { map } from 'rxjs/operators';
import { Subscription } from 'rxjs';
import { popupOkClickType, TipPopupComponent } from '../tipBasicComponents/tip-popup/tip-popup.component';
import { getCustomerName } from '../../utils/customerUtils';
import { isNullOrEmptyString } from '../../utils/objectUtils';

type ProcessReportOption = {
	reportType?: any;
	reportOption?: string;
	printRelatedAttachments?: boolean;
	headerImage?: boolean;
	includeTaskPlanning?: boolean;
	businessUnit?: string;
    useEmail?: boolean;
    includePopUpInformation?: any;
}

@Component({
    selector: 'audit-process',
    templateUrl: './auditProcess.html'
})
export class AuditProcessComponent extends AuditProcessCommonController implements OnInit, OnDestroy {
    amTypeListGridContainer: string;
    amTypeListGridConfig: TipGridConfig<AmType>;
    amTypeListGridData: AmType[];
    processReport: ProcessReportOption;
    isSubscribed: boolean = false;
  

    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.domain.infoDrillDown.componentSetter(element);
    }
    @ViewChild(TipEmailReportComponent) tipEmailReportComponent: TipEmailReportComponent;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    @ViewChild(GridComponent) amTypeListGridComponent: GridComponent;

    auditTrailComponent = new LazyLoadedChildHelper<TipAuditTrailComponent>();
    @ViewChild(TipAuditTrailComponent) set auditTrailComponentInit(element: TipAuditTrailComponent) {
        this.auditTrailComponent.componentSetter(element);
    }
    @ViewChild(TipPopupComponent) set tipPopupInit(element: TipPopupComponent) {
        this.domain.tipPopupComponent.componentSetter(element);
    }
    
    @ViewChild(AuditListComponent, { static: false }) auditListComponent: AuditListComponent;
    private navigationSubscription: Subscription | null = null;;
    private isNavigating: boolean = false;
    
    constructor(public auditProcessService: AuditProcessService, 
            public domain: AuditProcessDomain, 
            public notificationService: NotificationService,
            public tipSharedService: TipSharedService) {
        super('auditProcess', auditProcessService, domain, tipSharedService, notificationService);
        this.amTypeListGridContainer = 'amTypeListGridContainer';
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
        this.domain.allAttachmentBarSettings = [];
        this.processReport = {
            useEmail: false,
            headerImage: true,
            reportOption: "currentPageAm",
            printRelatedAttachments: false,
            businessUnit: this.userData.businessUnit
        };

        if (!this.vari) {
            this.initLanguage();
        }
        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
        });

        this.domain.isAuditReadOnly = true;
        this.domain.hasEdit = false;
        if (this.userData.menuAccessMap.AMfrmAMAudit384) {
            if (this.userData.menuAccessMap.AMfrmAMAudit384.accessType == "E") {
                this.domain.isAuditReadOnly = false;
                this.domain.hasEdit = true;
            }
        }

        if (this.userData.menuAccessMap.AMfrmAmType472 && this.userData.menuAccessMap.AMfrmAmType472.accessType) {
            this.domain.userHasViewAccessAmType = this.userData.menuAccessMap.AMfrmAmType472.accessType == 'E' ? true : false;
        } else {
            this.domain.userHasViewAccessAmType = true;
        }
    }
    
    ngOnInit(): void {
        super.onInit();
        this.loadAndPopulateCodesInDomain();
        this.setPwadmin();
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation();
        super.activate();
        this.setupNavigationSubscription();
    }
        
    ngOnDestroy(): void {
        super.onDestroy();
         this.cleanupNavigationSubscription();
    }

    setupNavigationSubscription() {
        if (this.navigationSubscription) {
            return; // Subscription already exists
        }

        this.navigationSubscription = this.auditProcessService.navigate$.pipe().subscribe(navAction => { 
                console.log('Navigation started:', navAction);
                 this.setupNavigation(navAction);
                console.log('Navigation finished:', navAction);
        });
    }

    cleanupNavigationSubscription() {
        if (this.navigationSubscription) {
            this.navigationSubscription.unsubscribe();
            this.navigationSubscription = null;
          }
    }
    drilldownAssignedTo() {
        this.viewInfoDrilldown(this.domain.assignedTo, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    canDeleteAudit() {
        if (this.domain.recordChanged) {
            return true;
        }
        if ((this.domain.isAuditReadOnly)) {
            return true;
        }
        let disableDelete = true;
        if (this.domain.getAmPwadmin() && this.domain.getAmPwadmin().alwCreateSchedAudit == 'T') {
            let params = this.domain.getAmPwadmin();
            let selectedRow = this.domain.getSelectedListRow();
           // console.log("Selected Row==>>", selectedRow);
            if (selectedRow && selectedRow.businessUnit == this.userData.businessUnit) {
                if (!this.isAmSchedulingDisabled && this.domain.getSelectedListRow()) {
                    if (params.alwDelStatWa == "T" && selectedRow.auditStatus == "W") {
                        disableDelete = false;
                    }
                    if (params.alwDelStatAll == "T") {
                        disableDelete = false;
                    }
                }
            }
        }
        return disableDelete;
    }

    deleteWarning() {
        showModal('#deleteWarning');
    }

    deleteAudit() {
        let selectedRow = this.domain.getSelectedListRow();
        let query = this.domain.getQuery();

        let params: AmDeleteScheduledAuditRequestDTO = {
            "amsn":         selectedRow.amsn,
            "businessUnit": selectedRow.businessUnit,
            "queryType":    query.queryType,
            "conditions":   query.conditions,
            "loginID":      this.userData.loginId,
            "loadOptions":  this.domain.loadOptions
        };

        this.auditProcessService.deleteAudit(params)
            .subscribe(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.reloadList(data);
                    this.uiRouter.stateService.go('app.auditprocess.auditlist');
                }
            });
    }

    isAuditApproved(){
        if(!isNullOrUndefined(this.domain.amRecord) && !isNullOrUndefined(this.domain.amRecord.auditApproved) && this.domain.amRecord.auditApproved === 'T') {
            return true;
          }else if(!isNullOrUndefined(this.domain.amRecord) && !isNullOrUndefined(this.domain.amRecord.auditApproved) && this.domain.amRecord.auditApproved === 'F'){
            return false;
          }
    }
    canCancelAudits() {
        return this.domain.recordChanged;
    }

    canSaveOrCancelAudits() {
        let res = false;
        if (!this.domain.recordChanged) {
            return false;
        }
        if (this.uiRouter.globals.current.name == 'app.auditprocess.auditresult' || 
            (this.domain.getAmPwadmin() && this.domain.getAmPwadmin().alwCreateSchedAudit == "T")) {
            if (this.domain.getAuditIdentificationParams() && !this.domain.isAuditReadOnly  && this.canEditThisRecord) { //TWJ-9568
                if (this.tipSharedService.stateInfoService.getCurrentState() == 'app.auditprocess.auditresult') {
                    if (this.domain.auditCriteriaAndDetails) {
                        res = true;
                    } else {
                        res = false;
                    }
                } else {
                    res = true;
                }
            }
        }
        return res;
    }

    canPrintOrPreviewReport() {
        let result = false;
        if (this.domain.getAmPwadmin() && this.domain.getAmPwadmin().alwProcessRptPrint == 'T') {
            result = true;
        }
        return result;
    }

    canEditAudits() {
        let allowScheduling = false;
        if (!this.domain.recordChanged && (!this.domain.isAuditReadOnly) && this.domain.getAmPwadmin() && this.domain.getAmPwadmin().alwCreateSchedAudit == 'T') {
            allowScheduling = true;
        }
        return allowScheduling;
    }

    isHidden(){
        if(this.tipSharedService.stateInfoService.getCurrentState() == 'app.auditprocess.auditlist'){
            return true;
        }else{
            return false;
        }
    }

    allowPrev() {
        if (this.domain.recordChanged || this.tipSharedService.stateInfoService.getCurrentState() == 'app.auditprocess.auditlist') {
            return false;
        }
        let result = (this.domain.currentAuditRecordIndex > 0 ? true : false);
        return result;
    }

    allowNext() {
        if (this.domain.recordChanged || this.tipSharedService.stateInfoService.getCurrentState() == 'app.auditprocess.auditlist') {
            return false;
        }
         let result = false;
        if ( this.domain.currentGridResults ) {
            result = (this.domain.currentAuditRecordIndex < (this.domain.currentGridResults.length - 1) ? true : false);
        }
        return result;
    }

    saveChanges() {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.domain.dispatchEvent('AM_RECORD_SAVE');
        });
    }

    viewReactivateButton() {
        let canReactivate = false;
        if (this.domain.getSelectedListRow() && this.domain.getSelectedListRow().businessUnit == this.userData.businessUnit && this.domain.getQuery().rStatus == 'I') {
            canReactivate = true;
        }
        return canReactivate;
    }

    reactivateWarning() {
        showModal('#reactivateWarning');
    }

    reactivateAudit() {
        let selectedRow = this.domain.getSelectedListRow();
        let query = this.domain.getQuery();

        let params: AmReactivateScheduledAuditRequestDTO = {
            "amsn":         selectedRow.amsn,
            "businessUnit": selectedRow.businessUnit,
            "queryType":    query.queryType,
            "conditions":   query.conditions,
            "rStatus":      query.rStatus
        };

        this.auditProcessService.reactivateAudit(params)
            .subscribe(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.tipSharedService.uiRouter.stateService.go('error', {'data': data.message});
                } else {
                    this.reloadList(data);
                    this.uiRouter.stateService.go('app.auditprocess.auditlist');
                }
            });
    }

    reloadList(data: AuditListResponseDTO) {
        this.domain.clearAndInitiate(false);
        
        this.domain.setAuditList(data.auditResponseDTO);
        this.domain.setCurrentGridResults(data.auditResponseDTO);

        if (data.auditResponseDTO.length > 0 && data.auditResponseDTO.length - 1 > this.domain.currentAuditRecordIndex - 1) {
            this.domain.currentAuditRecordIndex--;
            this.setRecord(this.domain.currentGridResults[this.domain.currentAuditRecordIndex]);
        } else if (data.auditResponseDTO.length == 1) {
            this.domain.currentAuditRecordIndex == 0;
            this.setRecord(this.domain.currentGridResults[this.domain.currentAuditRecordIndex]);
        } else {
            this.domain.currentAuditRecordIndex = 0;
        }

        this.domain.dispatchEvent("AM_RELOAD");       
    }

    //Schedule Audit
    scheduleAudit() {
        this.amTypeListGridConfig = this.getAmTypeListGridConfigs();
        let params: AuditSchedulingTypeRequestDTO = {
            "loginID":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.auditProcessService.getAuditSchedulingTypeSelect(params)
            .subscribe(data => {
                $log.info('Received: ', data);
                this.amTypeListGridData = data;
                showModal('#AmTypeSelect');
            });
    }

    getAmTypeListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.amTypeListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.auditProcessService.getAmTypeListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = this.amTypeListGridComponent.getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.amTypeSelectOkClick();
                }
            }
        };
        gridConfig.onKeyDown = (e) => {
            $log.info('onKeyDown', e.event.key);
            switch (e.event.key) {
                case "Enter":
                    e.handled = true;
                    this.amTypeSelectOkClick();
                    break;
                case "Escape":
                    e.handled = true;
                    hideModal('#AmTypeSelect');
                    break;
            }
        };
        return gridConfig;
    }

    amTypeSelectOkClick() {
        hideModal('#AmTypeSelect');

        if (this.domain.getSelectedListRow()) {
            this.unlockAudit();
        }
        let dataGrid = this.amTypeListGridComponent.getGridInstance();
        let selectedRow = dataGrid.getSelectedRowsData();

        let newAuditParams = {
            "auditDTO": {
                "amsn":                 null,
                "assignedTo":           null,
                "assignedToName":       null,
                "auditApproved":        null,
                "auditPerformedBy":     null,
                "auditStatus":          null,
                "auditType":            selectedRow[0].auditTypeCode,
                "auditTypeRev":         selectedRow[0].typeRev,
                "auditperformedByName": null,
                "businessUnit":         this.userData.businessUnit,
                "contract":             null,
                "customerName":         null,
                "customerNumber":       this.userData.restrictCustomer ? this.userData.restrictCustomer : null,
                "dateApproved":         null,
                "dateCompleted":        null,
                "dateStarted":          null,
                "factoryCode":          null,
                "inspBy":               null,
                "inspByName":           null,
                "isAuditViewOnly":      false,
                "location":             null,
                "passFail":             null,
                "priorityRating":       null,
                "programCode":          null,
                "project":              null,
                "revision":             0,
                "scheduleComments":     null,
                "scheduledDate":        null,
                "siteCode":             null,
                "summary":              null,
                "supplier":             null,
                "supplierName":         null,
                "toBeAudited":          null,
                "toBeAuditedName":      null,
                "whoModified":          this.userData.loginId,
                "isNew":                true
            }

        };

        this.domain.setAuditResultsParams("");
        this.domain.setAmType(selectedRow[0]);
        this.domain.setSelectedListRow(null);

        let header = {
            "sequenceNumber": "",
            "revision":       null,
            "auditType":      selectedRow[0].auditTypeCode,
            "auditStatus":    "W",
            "businessUnit":   this.userData.businessUnit,
            "assignedTo":     "",
            "dateAuditDue":   ""
        };

        this.setHeaderInfo(header);
        this.domain.isFromUIConfiguration = false;
        if(!isNullOrEmptyString(newAuditParams.auditDTO.customerNumber)) {
            getCustomerName(newAuditParams.auditDTO.customerNumber, this.userData.businessUnit, this.angularDataService).then(customerName => {
                newAuditParams.auditDTO.customerName = customerName;
                this.loadIdentificationtab(newAuditParams);
            })
            .catch(error => {
                this.loadIdentificationtab(newAuditParams);
            });
        } else {
            this.loadIdentificationtab(newAuditParams);
        }
    }

    loadIdentificationtab(newAuditParams: any): void {
        this.domain.setAuditIdentificationParams(newAuditParams);
        this.tipSharedService.uiRouter.stateService.go('app.auditprocess.auditidentification', newAuditParams, { "reload": 'app.auditprocess.auditidentification' });
    }

    //unlockAudit
    unlockAudit() {
        if (this.domain.selectedListRow.amsn != 0 && !this.domain.lockedByOther) {
            let params = {
                "amSn":         this.domain.selectedListRow.amsn,
                "businessUnit": this.domain.getSelectedListRow().businessUnit,
                "loginId":      this.userData.loginId,
                "moduleCode":   "AM"
            };
            this.auditProcessService.unlockAudit(params, false).subscribe(() => {});
            this.updateLockStatus(0, false);
        }
    }

    viewPreviewCriteriaButton() {
        return this.viewInitializeButton() && !this.isAmSchedulingDisabled;
    }

    viewInitializeButton() {
        let canView = false;
        if (this.tipSharedService.stateInfoService.getCurrentState() != 'app.auditprocess.auditidentification') {
            return canView;
        }
        if (
            (this.domain.amRecord.auditStatus == 'W'
            && this.domain.amRecord.amsn && this.domain.amRecord.amsn > 0
            && !this.domain.isAuditReadOnly
            && !this.domain.lockedByOther
            && (this.domain.amRecord.assignedTo == this.userData.loginId || (this.domain.amRecord.assignedTo != this.userData.loginId && this.domain.getAmPwadmin() && this.domain.getAmPwadmin().alwAssignedToEditOnly == 'F'))))  {
            canView = true;
        }
        return canView;
    }

    clickInitiate() {
        this.domain.dispatchEvent('AM_INITIATE');
    }

    clickPreviewCrit() {
        this.domain.dispatchEvent('AM_PREVIEW');
    }

    viewReassignButton() {
        let canView = false;
        if (this.tipSharedService.stateInfoService.getCurrentState() == 'app.auditprocess.auditlist') {
            //
        }
        if (this.tipSharedService.stateInfoService.getCurrentState() == 'app.auditprocess.auditidentification') {
            if (this.domain.amRecord && !this.domain.isAuditReadOnly && !this.isAmSchedulingDisabled && !this.domain.lockedByOther) {
                canView = true;
            } else {
                canView = false;
            }
        }
        if (this.tipSharedService.stateInfoService.getCurrentState() == 'app.auditprocess.auditresult') {
            //
        }
        return canView;
    }

    clickReassign() {
        this.domain.dispatchEvent('AM_REASSIGN');
    }

    viewGenerateCAButton() {
        let canView = false;
        if (this.tipSharedService.stateInfoService.getCurrentState() == 'app.auditprocess.auditresult' && this.domain.caRequired) {
            canView = true;
        }
        return canView;
    }

    clickGenerateCA() {
        if(this.canSaveOrCancelAudits()) {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.domain.dispatchEvent('AM_GENERATE_CA');
        }
    }

    viewOfflineButton() {
        let canView = false;
        if (this.tipSharedService.stateInfoService.getCurrentState() == 'app.auditprocess.auditresult' && !this.domain.isFromUIConfiguration && !this.domain.isAuditReadOnly) {
            canView = true;
        }
        return canView;
    }

    clickOfflineAudit() {
        this.domain.dispatchEvent('AM_OFFLINE_AUDIT');
    }

    viewCompleteButton() {
        let canView = false;
        if (this.tipSharedService.stateInfoService.getCurrentState() == 'app.auditprocess.auditresult' && !this.domain.isFromUIConfiguration) {
            canView = true;
        }
        return canView;
    }

    isCompleteEnabled () {
        return  (!this.domain.isAuditReadOnly && !this.domain.lockedByOther &&
                this.domain.getAmPwadmin() && this.domain.getAmPwadmin().alwCompleteAudit == 'T' &&
                this.domain.amRecord && this.domain.amRecord.auditStatus == 'S');
    }

    clickComplete () {
        this.domain.dispatchEvent('AM_COMPLETE');
    }

    //reverse Function

    viewReverseButton() {
        let canView = false;
        if (this.tipSharedService.stateInfoService.getCurrentState() == 'app.auditprocess.auditresult') {
            return canView;
        }
        if (this.domain.getAuditList().length > 0 && !this.isReocredReadOnly()) {
            if (this.domain.getAmPwadmin().alwRvrsRvsCls == "T" && this.domain.getSelectedListRow().auditStatus == "C") {
                canView = true;
            }
            if (this.domain.getAmPwadmin().alwRvrsRvsOther == "T" && this.domain.getSelectedListRow().auditStatus == "S") {
                canView = true;
            }
        }
        return canView;
    }

    clickReverse() {
        if (this.domain.getSelectedListRow().auditStatus == "S") {
            showModal('#AmRevFromS');
        } else {
            showModal('#AmRevFromC');
        }
    }

    reverseComp() {
        showModal('#AmRevClearReview');
    }

    reverseAudit(input: string) {
        let params: AmReverseAuditRequestDTO = {
            "amsn":         this.domain.getSelectedListRow().amsn,
            "businessUnit": this.domain.getSelectedListRow().businessUnit,
            "loginId":      this.userData.loginId,
            "clearReview":  Boolean(input)
        };

        this.auditProcessService.reverseAudit(params)
            .subscribe(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.tipSharedService.uiRouter.stateService.go('error', { "data": data.message });
                } else {
                    let auditList = this.domain.getAuditList();
                    auditList[this.domain.currentAuditRecordIndex] = data.amRecord;
                    this.domain.setAuditList(auditList);
                    this.domain.setSelectedListRow(data.amRecord);
                    this.setRecord(data.amRecord);
                    this.domain.dispatchEvent('AM_RECORD_CHANGED');
                }
            });
    }

    cancelChanges() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            if (this.domain.getCurrentGridResults() && this.domain.getCurrentGridResults().length > 0) {
                this.setRecord(this.domain.currentGridResults[this.domain.currentAuditRecordIndex]);
                this.domain.dispatchEvent('AM_RECORD_CHANGED');
                this.unlockAudit();
                this.clearRecordChanged();
            } else {
                this.clearRecordChanged();
                this.clearHeaderInfo();
                this.tipSharedService.uiRouter.stateService.go('app.auditprocess.auditlist');
            }
        });
    }

    async emailReport() {
        const params = await this.prepParamsForReport();
        this.tipEmailReportComponent.openEmailReport({emailClass: "AmReportRequestDTO", emailParams: params});
    }

    async downloadProcessReport() {
        const params = await this.prepParamsForReport();
        this.tipDownloadFileComponent.downloadFileFromServer({method: 'POST', name: 'am/getReport', fields: params});
    }

    printRelAttachDisable() {
        let result = true;
        if (this.processReport.reportOption != 'listOfAllAm') {
            result = false;
        } else {
            this.processReport.printRelatedAttachments = false;
        }
        return result;
    }

    downloadReport() {
        if (this.validateRequestData()) {
            showModal('#processReport');
        }
    }

    async reportSelectChoice(choice: string) {
        const params = await this.prepParamsForReport();
        if (choice == 'download') {
            this.tipDownloadFileComponent.downloadFileFromServer({method: 'POST', name: 'am/getReport', fields: params});
        } else if (choice == 'email') {
            this.tipEmailReportComponent.openEmailReport({emailClass: "AmReportRequestDTO", emailParams: params});
        }
    }

    validateRequestData() {
        let isValid = true;
        if (!this.domain.sequenceNumber) {
            $log.info("Select Audit before continue.");
            isValid = false;
        }
        return isValid;
    }

     async prepParamsForReport() {
        let params: AmReportRequestDTO = {};
        params.amsn = this.domain.sequenceNumber;
        params.amNumber = "";
        params.amBusinessUnit = this.domain.businessUnit
        params.reportBusinessUnit = ((this.domain.amRecord && this.domain.amRecord.businessUnit) ?  this.domain.amRecord.businessUnit : this.userData.businessUnit);
        params.amsnList = [];
        params.reportOption = this.processReport.reportOption;
        params.printRelatedAttachments = this.processReport.printRelatedAttachments;
        params.headerImage = this.processReport.headerImage;
        if (this.processReport.reportOption == "selectedAm") {
            let selectedRows = this.domain.allSelectedListRows;
            params.amsnList = selectedRows.map(item => item.amsn);
            
        }else if(this.processReport.reportOption == "currentPageAm") {
            let selectedRows = this.domain.currentGridResults;
            params.amsnList = selectedRows.map(item => item.amsn);
        } else if (!this.processReport || !this.processReport.reportOption) {
            params.amsn = this.domain.selectedListRow.amsn;
        } else {
            if(this.domain.lastQuery){
                await this.loadListForAuditDownload(this.domain.lastQuery, undefined, true);
                params.amsnList = this.domain.auditListForDownload.map(item => item.amsn);
                    
            }
        }
        params.amsn = this.domain.selectedListRow.amsn;
        return params;
    }

    updateSaveAmType() {
        const params: AmTypeUpdateSaveRequestDTO = {
            "amType":         this.amTypeDomain.currentSelectedRecord,
            "isDeleting":     false,
            "businessUnit":   this.userData.businessUnit,
            "memoText":       this.amTypeDomain.memoText,
            "memoTextEdited": this.amTypeDomain.memoTextEdited
        };

        return this.auditProcessService.updateSaveAmTypeRecord(params)
            .subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                } else {
                    if (this.amTypeDomain.newRecord) {
                        this.amTypeDomain.amTypeGridData = this.amTypeDomain.amTypeGridData.filter(row => row.amTypePk > 0);
                        this.amTypeDomain.amTypeGridData.push(data.amType);
                        this.amTypeDomain.amTypeGridOriginalData = lodash.cloneDeep(this.amTypeDomain.amTypeGridData);
                        this.amTypeDomain.currentRecordIndex = this.amTypeDomain.amTypeGridData.length - 1;
                        this.amTypeDomain.currentSelectedRecord = data.amType;
                    } else {
                        this.amTypeDomain.amTypeGridData[this.amTypeDomain.currentRecordIndex] = data.amType;
                        this.amTypeDomain.amTypeGridOriginalData = lodash.cloneDeep(this.amTypeDomain.amTypeGridData);
                        this.amTypeDomain.currentSelectedRecord = data.amType;
                    }
                    this.domain.setAmType(this.amTypeDomain.currentSelectedRecord);
                    this.domain.setAuditIdentificationParams(this.amTypeDomain.currentSelectedRecord);
                    this.amTypeDomain.clearFlags();
                    return true;
                }
            });
    }

    canClickDone() {
        if (this.domain.stateToReturn) {
            return true;
        } else {
            return false;
        }
    }

    onDoneClick() {
        if (this.domain.stateToReturn) {
            let params = {};
            let stateToGo = this.domain.stateToReturn;
            this.tipSharedService.uiRouter.stateService.go(stateToGo, params);
            this.domain.stateToReturn = null;
        }
    }

    showAuditTrail() {
        this.auditTrailComponent.loadComponent().then(element => {
            element.showAuditTrail('AM', this.domain.sequenceNumber, this.userData.businessUnit)
        });
    }

    allowCopyToClipboard(): boolean {
        return this.domain.getSelectedListRow() && this.domain.getSelectedListRow().amsn > 0;
    }

    copyToClipboard(): void {
        const amRecord: AuditListResultDTO = this.domain.getSelectedListRow();
        const params: ClipboardLinkParamsType = {
            "state"        : auditIdentificationState.name,
            "snKey"        : "amsn",
            "snValue"      : amRecord.amsn.toString(),
            "businessUnit" : amRecord.businessUnit
        };
        copyLinkToClipboard(params);
    }

    async goToFirstRecord(event: MouseEvent) {
        if (!this.isNavigating) {
          this.isNavigating = true;
          await this.auditProcessService.navigate({ action : 'first'}, event);
          this.isNavigating = false;
        }
    }
    
      async goToPreviousRecord(event: MouseEvent) {
        if (!this.isNavigating) {
            this.isNavigating = true;
            await this.auditProcessService.navigate({ action : 'previous'}, event);
            this.isNavigating = false;
        }
      }
    
     async goToNextRecord(event: MouseEvent) {
        if (!this.isNavigating) {
            this.isNavigating = true;
            await this.auditProcessService.navigate({ action : 'next'}, event);
            this.isNavigating = false;
        }
      }
    
      async goToLastRecord(event: MouseEvent) {
        if (!this.isNavigating) {
            this.isNavigating = true;
            this.auditProcessService.navigate({ action: 'last'}, event);
            this.isNavigating = false;
        }
      }

       async loadListForAuditDownload(params: QueryBuilderQueryType, qsource?: QuerySourceType, downloadReport?: boolean) {
        if (!isNullOrUndefined(qsource) && qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        } 
        this.domain.lastQuery = params;
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
        if (params) {       
                if(!isNullOrUndefined(downloadReport) && downloadReport){
                    params.exportingData = true;
                }else{
                    params.exportingData = false;
                }
                params.requireTotalCount = true;
                
                return firstValueFrom(this.angularDataService.queryAuditList(params).pipe(
                    map(res => res.body)
                )).then((response)=>{
                    if(response){
                        if (response.message && response.messageType != "INFO") {
                            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(response.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                            return Promise.resolve({
                                "data":       [],
                                "totalCount": 0
                            });
                        }else{
                            if (response.message) {
                                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(response.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                            }
                            if(downloadReport){
                                this.domain.auditListForDownload = response.auditResponseDTO;
                            }
                            return Promise.resolve({
                                "data": response.auditListResponseDTO,
                                "totalCount": response.totalCount
                            });
                        }
                    }

                });         
         }
        
    }  

    async setupNavigation(navAction) {
        if (this.isSubscribed) {
            console.log('Navigation in progress, skipping');
            return;
        }

        this.isSubscribed = true;
        console.log('setupNavigation started', navAction);
        try {
            const pageSize = this.domain.pageSize;
            switch (navAction.action) {
                case 'first':
                    this.domain.currentAuditRecordIndex = 0;
                    break;

                case 'previous':
                    if (this.domain.currentAuditRecordIndex !== 0) {
                        this.domain.currentAuditRecordIndex = this.domain.currentAuditRecordIndex - 1;
                    }
                    break;

                case 'next':
                    if (this.domain.currentAuditRecordIndex !== (pageSize - 1)) {
                        this.domain.currentAuditRecordIndex = this.domain.currentAuditRecordIndex + 1;
                    }
                    break;

                case 'last':
                    this.domain.currentAuditRecordIndex = pageSize - 1;
                    break;

            }

            // Common code outside the switch block
            await this.setRecord(this.domain.currentGridResults[this.domain.currentAuditRecordIndex]);
            if (!this.tipSharedService.stateInfoService.getCurrentState().includes('auditlist')) {
                this.domain.dispatchEvent("AM_RECORD_CHANGED");
            }
        } finally {
            this.isSubscribed = false;
            console.log('setupNavigation finished', navAction);
        }
    } 
    
    ncPopuDataClickOk(data: popupOkClickType) : void {
        this.domain.popupOkClickedData = data;
        this.domain.dispatchEvent("POP_UP_DATA_OK_CLICKED");
    }

    ncPopupDataClickCancel() : void {
        this.domain.dispatchEvent("POP_UP_DATA_CANCEL_CLICKED");
    }
   
    
}
