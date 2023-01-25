import $log from 'hlog';
import lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { AuditProcessCommonController } from "./auditProcessCommon.controller";
import { AuditProcessDomain } from "./auditProcess.domain";
import { AuditProcessService } from "./auditProcess.service";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { dateToFrmtDate, dateToFrmtDateDetailed, dateToFrmtDateDetailedCorrectHours, frmtDateDetailedToDate, frmtDateToDate } from '../../utils/dateUtils';
import { hideModal, showModal } from '../../utils/htmlComponentUtils';
import { isNullOrEmpty } from '../../utils/objectUtils';
import { firstValueFrom } from '../../utils/observableUtils';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { TipInfoDrilldownComponent } from '../common/tipInfoDrilldown/tipInfoDrilldown.component';
import { InfoDrillDownType } from '../../common/dataservice/dto/infoDrilldownRequestDTO.model';
import { GridComponent, gridDoubleClick } from '../tipBasicComponents/grid/grid.component';
import { RecordLockingRequestDTO } from '../../common/dataservice/dto/recordLockingRequestDTO.model';

@Component({
    selector: 'audit-process',
    templateUrl: './auditProcess.html'
})
export class AuditProcessComponent extends AuditProcessCommonController implements OnInit, OnDestroy, AfterViewInit {
    amTypeListGridContainer: string;
    findFormLoaded: {};
    isAmSchedulingDisabled: boolean;
    $q: any;
    $state: any;
    scope: any;
    amTypeListGridConfig: any;
    amTypeListGridData: any;
    messageDialogBoxService: any;
    notificationService: any;
    sequenceNumber: any;
    businessUnit: any;
    lookUpUIElementById: any;
    adminDrawerView: any;
    hasCustomElement: boolean;
    isCustomElementUpdated: boolean;
    amTypeDomain: any;
    customElementData: {};
    isFromAmUIConfig: any;
    assignedTo: string;

    auditStatus: string;
    revision: any;
    auditType: any;
    dateAuditDue: any;

    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    } 

    @ViewChild(GridComponent) amTypeListGridComponent: GridComponent;
    
    constructor(public auditProcessService: AuditProcessService, public domain: AuditProcessDomain, 
            public tipSharedService: TipSharedService) {
        super('auditProcess', auditProcessService, domain, tipSharedService);
        this.amTypeListGridContainer = 'amTypeListGridContainer';
        // this.notificationService = notificationService;
        this.findFormLoaded = {};
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.domain.allAttachmentBarSettings = [];

        if (!this.vari) {
            this.initLanguage();
        }
        this.tipSharedService.rootScope.$on('UPDATE_LANG', () => {
            this.vari = this.dataService.returnLanguage();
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
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        throw new Error("Method not implemented.");
    }

    drilldownAssignedTo() {
        this.viewInfoDrilldown(this.assignedTo, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    viewInfoDrilldown(drilldownValue: any, caption: string, drilldownType: InfoDrillDownType) {
        this.infoDrillDown.loadComponent()
            .then(component => {
                component.showInfoDrilldown(caption, {
                    drilldownType,
                    drilldownValue: drilldownValue,
                    businessUnit: this.userData.businessUnit
                });
            });
    }

    setHeaderInfo(rowData, thisScope) {
        if (rowData) {
            thisScope.sequenceNumber = rowData.amsn;
            thisScope.revision = rowData.revision;
            thisScope.auditType = rowData.auditType;
            thisScope.auditStatus = rowData.auditStatus;
            thisScope.businessUnit = rowData.businessUnit;
            thisScope.assignedTo = rowData.assignedTo;
            thisScope.dateAuditDue = dateToFrmtDate(rowData.scheduledDate);
        }
    }

    clearHeaderInfo(thisScope) {
        thisScope.sequenceNumber = "";
        thisScope.revision = "";
        thisScope.auditType = "";
        thisScope.auditStatus = "";
        thisScope.businessUnit = "";
        thisScope.assignedTo = "";
        thisScope.dateAuditDue = "";
    }

    navigateToIdentification(params) {
        this.tipSharedService.uiRouter.stateService.go('app.auditprocess.auditidentification', params);
    }

    setPwadmin() {
        if (!this.domain.amPwadmin) {
            return this.auditProcessService.getAMPwadmin().subscribe(data => {
                $log.info('get AMPWADMIN: ', data);
                if (data.message) {
                    this.tipSharedService.uiRouter.stateService.go('error', { "data": data.message });
                } else {
                    this.domain.setAmPwadmin(data.pwadmin);
                    this.isAmSchedulingDisabled = true;
                    if (this.domain.getAmPwadmin() && this.domain.getAmPwadmin().alwCreateSchedAudit == "T") {
                        this.isAmSchedulingDisabled = false;
                    }
                }
            });
        } else {
            let deferred = this.$q.defer();
            deferred.resolve([]);
            return deferred.promise;
        }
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

        let params = {
            "amsn":         selectedRow.amsn,
            "businessUnit": selectedRow.businessUnit,
            "queryType":    query.queryType,
            "conditions":   query.conditions,
            "loginID":      this.userData.loginId
        };

        this.auditProcessService.deleteAudit(params)
            .subscribe(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.reloadList(data);
                    $('#audits').trigger('click');
                }
            });
    }

    canCancelAudits() {
        return this.domain.recordChanged;
    }

    canSaveOrCancelAudits() {
        let res = false;
        if (!this.domain.recordChanged) {
            return false;
        }
        if (this.domain.getAmPwadmin() && this.domain.getAmPwadmin().alwCreateSchedAudit == "T") {
            if (this.domain.getAuditIdentificationParams() && !this.domain.isAuditReadOnly) {
                if (this.$state.current.name == 'app.auditprocess.auditresult') {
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

    markRecordChanged() {
        this.domain.recordChanged = true;
    }

    clearRecordChanged() {
        this.domain.recordChanged = false;
    }

    canEditAudits() {
        let allowScheduling = false;
        if (!this.domain.recordChanged && (!this.domain.isAuditReadOnly) && this.domain.getAmPwadmin() && this.domain.getAmPwadmin().alwCreateSchedAudit == 'T') {
            allowScheduling = true;
        }
        return allowScheduling;
    }

    allowPrev() {
        if (this.domain.recordChanged) {
            return false;
        }
        let result = (this.domain.currentAuditRecordIndex > 0 ? true : false);
        return result;
    }

    allowNext() {
        if (this.domain.recordChanged) {
            return false;
        }
        let result = false;
        if ( this.domain.currentGridResults ) {
            result = (this.domain.currentAuditRecordIndex < (this.domain.currentGridResults.length - 1) ? true : false);
        }
        return result;
    }

    saveChanges() {
        //TODO: 
        // saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
        //     this.scope.$broadcast('AM_RECORD_SAVE');
        // });
    }

    viewReactivateButton() {
        let canReactivate = false;
        if (this.domain.getSelectedListRow() && this.domain.getSelectedListRow().businessUnit == this.userData.businessUnit && this.domain.getQuery().rStatus == 'I') {
            canReactivate = true;
        }
        return canReactivate;
    }

    reactivateAudit() {
        let selectedRow = this.domain.getSelectedListRow();
        let query = this.domain.getQuery();

        let params = {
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
                }
            });
    }

    reloadList(data) {
        this.domain.clearAndInitiate();
        this.domain.setAuditList(data.auditResponseDTO);
        if (data.auditResponseDTO.length > 0 && data.auditResponseDTO.length - 1 > this.domain.currentAuditRecordIndex - 1) {
            this.domain.currentAuditRecordIndex--;
            this.setRecord(this.domain.currentGridResults[this.domain.currentAuditRecordIndex], this);
        } else if (data.length == 1) {
            this.domain.currentAuditRecordIndex == 0;
            this.setRecord(this.domain.currentGridResults[this.domain.currentAuditRecordIndex], this);
        } else {
            this.domain.currentAuditRecordIndex = 0;
        }

        this.scope.$broadcast('AM_RELOAD');
    }

    //Schedule Audit
    scheduleAudit() {
        this.amTypeListGridConfig = this.getAmTypeListGridConfigs();
        this.auditProcessService.getAuditSchedulingTypeSelect(this.userData)
            .subscribe(data => {
                $log.info('Received: ', data);
                // if (data.message) {
                //     this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                // } else 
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
            "revision":       "",
            "auditType":      selectedRow[0].auditTypeCode,
            "auditStatus":    "W",
            "businessUnit":   this.userData.businessUnit,
            "assignedTo":     "",
            "dateAuditDue":   ""
        };

        this.setHeaderInfo(header, this);
        this.domain.isFromUIConfiguration = false;
        this.domain.setAuditIdentificationParams(newAuditParams);
        this.$state.go('app.auditprocess.auditidentification', newAuditParams, { "reload": 'app.auditprocess.auditidentification' });
        // this.$state.go('app.auditprocess.auditidentification', newAuditParams);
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
            firstValueFrom(this.tipSharedService.angularDataService.unlockAudit(params, false));
            this.updateLockStatus(0, false);
        }
    }

    lockAudit ( lockSn ) {
        if (lockSn) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       lockSn,
                "moduleCode":   "AM"
            };
            return this.auditProcessService.lockRecord(params).subscribe( result => {
                if ( result && result.lockStatus) {
                    if (result.lockStatus.lockedBy == this.userData.loginId) {
                        this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(result.lockStatus);
                        if (result.lockStatus.lockedInOtherSession === 'T') {
                            return this.tipSharedService.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    return this.updateRecordLockWithNewSession("AM", lockSn).then(() => {
                                        return result.lockStatus;
                                    });
                                } else {
                                    this.updateLockStatus(0, true);
                                }
                                return result.lockStatus;
                            });
                        } else {
                            this.updateLockStatus(lockSn, false);
                        }
                    } else {
                        this.updateLockStatus(0, true);
                    }

                    return result.lockStatus;
                }
                // this.domain.setSelectedViewOnlyStatus( false );
                // this.setReassignButton();
                return null;
            });
        }
    }

    checkRecordLockStatus(lockSn: number) {
        this.domain.lockedByOther = false;
        this.domain.recordLockStatusMessage = "";
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   "AM"
        };
        return this.auditProcessService.recordLockStatus(params).subscribe(data => {
            if (data) {
                if (data.isLocked && data.lockedBy != this.userData.loginId) {
                    this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(data);
                    this.updateLockStatus(0, true);
                } else if ( data.isLocked && data.lockedBy == this.userData.loginId) {
                    this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(data);
                    if (data.lockedInOtherSession === 'T') {
                        return this.tipSharedService.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                return this.updateRecordLockWithNewSession("AM", lockSn).then(() => {
                                    return data;
                                });
                            } else {
                                this.updateLockStatus(0, true);
                            }
                            return data;
                        });
                    } else {
                        this.updateLockStatus(lockSn, false);
                    }
                } else {
                    this.updateLockStatus(0, false);
                }

                return data;
            }

            return null;
        });
    }

    onNotificationArrived(data) {
        if ( data.isLocked && data.lockedBy != this.userData.loginId) {
            // this.setScreenViewOnly(true); TODO:
            // uiLayoutUtils.setScreenViewOnly();
            let message = this.generateRecordLockInfoMessage(data);
            this.domain.recordLockStatusMessage = lodash.cloneDeep(message);
            this.domain.lockedByOther = true;
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
            });
        } else if (data.isLocked && data.lockedBy == this.userData.loginId) {
            this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(data);
            this.handleRecordLockForSameUserOnNotificationArrived(data, "AM", {
                "showPromptIfLockedInOtherSession": true,
                "messageDialogBoxService":          this.messageDialogBoxService,
                "handleLockInSameSession":          () => {
                    this.updateLockStatus(data.lockSn, false);
                },
                "handleLockInOtherSession": () => {
                    // this.setScreenViewOnly(true); TODO:
                    // uiLayoutUtils.setScreenViewOnly();
                    this.updateLockStatus(0, true);
                },
                "onClickOkInPrompt": () => this.clearRecordChanged()
            });
        } else {
            this.domain.lockedByOther = false;
        }
    }

    subscribeRecordLockUpdate(record) {
        if (this.notificationService) {
            if (record && record.amsn > 0) {
                //First unsubscribe existing topics so we don't have user subscribed to duplicate topic.
                this.notificationService.unsubscribe("AM" + record.amsn + this.userData.businessUnit, this);
            }
            this.notificationService.subscribe("AM" + record.amsn + this.userData.businessUnit, this);
        }
    }

    //navigation
    prevRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentAuditRecordIndex > 0) {
            this.unlockAudit();
            this.domain.currentAuditRecordIndex--;
            this.setRecord(this.domain.currentGridResults[this.domain.currentAuditRecordIndex], this);
            this.scope.$broadcast('AM_RECORD_CHANGED');
        }
    }

    nextRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentAuditRecordIndex < this.domain.currentGridResults.length - 1) {
            this.unlockAudit();
            this.domain.currentAuditRecordIndex++;
            this.setRecord(this.domain.currentGridResults[this.domain.currentAuditRecordIndex], this);
            this.scope.$broadcast('AM_RECORD_CHANGED');
        }
    }

    firstRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.unlockAudit();
            this.domain.currentAuditRecordIndex = 0;
            this.setRecord(this.domain.currentGridResults[this.domain.currentAuditRecordIndex], this);
            this.scope.$broadcast('AM_RECORD_CHANGED');
        }
    }

    lastRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.unlockAudit();
            this.domain.currentAuditRecordIndex = this.domain.currentGridResults.length - 1;
            this.setRecord(this.domain.currentGridResults[this.domain.currentAuditRecordIndex], this);
            this.scope.$broadcast('AM_RECORD_CHANGED');
        }
    }

    setRecord(record, scope) {
        this.setHeaderInfo(record, scope);
        this.domain.setSelectedListRow(record);
        this.domain.setAuditIdentificationParams(record);
        this.domain.setAuditResultsParams("");
    }

    loadAndPopulateCodesInDomain() {
        this.loadLocationCodes();
        this.loadFactoryCodes();
        this.loadFracasIdentifier();
    }

    loadLocationCodes() {
        let params = {
            "appliesToAm":  "T",
            "businessUnit": this.userData.businessUnit
        };
        if (this.domain.locationCodes && this.domain.locationCodes.length <= 0) {
            return this.auditProcessService.getLocationCodeList(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.locationCodes = data.locationCodesStringList;
                }
            });
        }
    }

    loadFactoryCodes() {
        let params = {
            "appliesToAm":  "T",
            "businessUnit": this.userData.businessUnit
        };
        if (this.domain.factoryCodes && this.domain.factoryCodes.length <= 0) {
            return this.auditProcessService.getFactoryCodeList(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.factoryCodes = data.factoryCodesStringList;
                }
            });
        }
    }

    loadFracasIdentifier() {
        let params = {
            "rStatus":      "A",
            "businessUnit": this.userData.businessUnit
        };
        if (this.domain.fracasIdentifierList && this.domain.fracasIdentifierList.length <= 0) {
            return this.auditProcessService.getFracasIdentifierList(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.fracasIdentifierList = data.fracasIdentifierStringList;
                }
            });
        }
    }

    viewInitializeButton() {
        let canView = false;
        if (this.$state.current.name != 'app.auditprocess.auditidentification') {
            return canView;
        }
        if (
            (this.domain.amRecord.auditStatus == 'W'
            && this.domain.amRecord.amsn && this.domain.amRecord.amsn > 0
            && !this.domain.isAuditReadOnly && !this.isAmSchedulingDisabled
            && !this.domain.lockedByOther
            && (this.domain.amRecord.assignedTo == this.userData.loginId || (this.domain.amRecord.assignedTo != this.userData.loginId && this.domain.getAmPwadmin() && this.domain.getAmPwadmin().alwAssignedToEditOnly == 'F'))))  {
            canView = true;
        }
        return canView;
    }

    clickInitiate() {
        this.scope.$broadcast('AM_INITIATE');
    }

    clickPreviewCrit() {
        this.scope.$broadcast('AM_PREVIEW');
    }

    viewReassignButton() {
        let canView = false;
        if (this.$state.current.name == 'app.auditprocess.auditlist') {
            //
        }
        if (this.$state.current.name == 'app.auditprocess.auditidentification') {
            if (this.domain.amRecord && !this.domain.isAuditReadOnly && !this.isAmSchedulingDisabled && !this.domain.lockedByOther) {
                canView = true;
            } else {
                canView = false;
            }
        }
        if (this.$state.current.name == 'app.auditprocess.auditresult') {
            //
        }
        return canView;
    }

    clickReassign() {
        this.scope.$broadcast('AM_REASSIGN');
    }

    setCaRequired(val) {
        this.domain.caRequired = val;
    }

    viewGenerateCAButton() {
        let canView = false;
        if (this.$state.current.name == 'app.auditprocess.auditresult' && this.domain.caRequired) {
            canView = true;
        }
        return canView;
    }

    clickGenerateCA() {
        this.scope.$broadcast('AM_GENERATE_CA');
    }

    viewOfflineButton() {
        let canView = false;
        if (this.$state.current.name == 'app.auditprocess.auditresult' && !this.domain.isFromUIConfiguration && !this.domain.isAuditReadOnly) {
            canView = true;
        }
        return canView;
    }

    clickOfflineAudit() {
        this.scope.$broadcast('AM_OFFLINE_AUDIT');
    }

    viewCompleteButton() {
        let canView = false;
        if (this.$state.current.name == 'app.auditprocess.auditresult' && !this.domain.isFromUIConfiguration) {
            canView = true;
        }
        return canView;
    }

    isCompleteEnabled () {
        // $log.info('alwCompleteAudit', this.domain.getAmPwadmin().alwCompleteAudit);
        // $log.info('amRecord', this.domain.amRecord);
        // if (this.domain.amRecord) {
        //     $log.info('auditStatus', this.domain.amRecord.auditStatus);
        // }
        return  (!this.domain.isAuditReadOnly && !this.domain.lockedByOther &&
                this.domain.getAmPwadmin() && this.domain.getAmPwadmin().alwCompleteAudit == 'T' &&
                this.domain.amRecord && this.domain.amRecord.auditStatus == 'S');
    }

    clickComplete () {
        this.scope.$broadcast('AM_COMPLETE');
    }

    //reverse Function

    viewReverseButton() {
        let canView = false;
        if (this.$state.current.name == 'app.auditprocess.auditresult') {
            return canView;
        }
        if (!this.domain.isAuditReadOnly && this.domain.getAuditList().length > 0 && this.domain.getSelectedListRow()
                && this.domain.getSelectedListRow().businessUnit == this.userData.businessUnit && !this.domain.lockedByOther) {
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

    reverseAudit(input) {
        let query = this.domain.getQuery();

        let params = {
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
                    let AuditList = this.domain.getAuditList();
                    AuditList[this.domain.currentAuditRecordIndex] = data.amRecord;
                    this.domain.setAuditList(AuditList);
                    this.domain.setSelectedListRow(data.amRecord);
                    this.setRecord(data.amRecord, this);
                    this.scope.$broadcast('AM_RECORD_CHANGED');
                }
            });
    }

    cancelChanges() {
        // TODO:
        // cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            if (this.domain.getCurrentGridResults() && this.domain.getCurrentGridResults().length > 0) {
                this.setRecord(this.domain.currentGridResults[this.domain.currentAuditRecordIndex], this);
                this.scope.$broadcast('AM_RECORD_CHANGED');
                this.unlockAudit();
                this.clearRecordChanged();
            } else {
                this.clearRecordChanged();
                this.$state.go('app.auditprocess.auditlist');
            }
        // });
    }

    // showAuditTrail() {
    //     let params = {};
    //     params.amsn = this.sequenceNumber;
    //     params.module = "AM";
    //     params.businessUnit = this.businessUnit;

    //     this.API_BASE_URL = this.dataService.API_BASE_URL;
    //     var url = this.API_BASE_URL + '/getAuditTrail';
    //     var form = document.createElement("form");
    //     form.method = "POST";
    //     form.action = url;
    //     form.encoding = "application/x-www-form-urlencoded";
    //     this.addFieldsToDownloadForm(params, form);

    //     document.body.appendChild(form);

    // }

    downloadReport() {
        // TODO:
        // if (this.validateRequestData()) {
        //     openReportOption(this);
        // }
    }

    reportSelectChoice(choice) {
        // TODO:
        // if (choice == 'download') {
        //     downloadFileFromServer('POST', 'am/getReport', this.prepParamsForReport());
        // } else if (choice == 'email') {
        //     openEmailReport(this, this.prepParamsForReport(), 'AmProcessReportDTO');
        // }
    }

    validateRequestData() {
        let isValid = true;
        //Todo
        if (!this.sequenceNumber) {
            $log.info("Select Audit before continue.");
            isValid = false;
            // this.warningMessage = "Select Audit before continue.";
            // angular.element('#warningMess').modal('show');
        }
        return isValid;
    }

    // constructDownloadForm() {
    //     this.API_BASE_URL = this.dataService.API_BASE_URL;
    //     var url = this.API_BASE_URL + 'am/getReport';
    //     var form = document.createElement("form");
    //     form.method = "POST";
    //     form.action = url;
    //     form.encoding = "application/x-www-form-urlencoded";
    //     let params = this.prepParamsForReport();
    //     this.addFieldsToDownloadForm(params, form);

    //     document.body.appendChild(form);

    //     return form;
    // }

    // addFieldsToDownloadForm(params, form) {
    //     Object.keys(params).forEach(function (key) {
    //         var value = params[key];

    //         var hiddenField = document.createElement("input");
    //         hiddenField.setAttribute("type", "hidden");
    //         hiddenField.setAttribute("name", key);
    //         hiddenField.setAttribute("value", value);

    //         form.appendChild(hiddenField);
    //     });
    // }

    prepParamsForReport() {
        // TODO:
        // let params = {};
        // params.amsn = this.sequenceNumber;
        // params.businessUnit = this.businessUnit;
        // return params;
    }

    /**Called when user click on Add Data segment from AM Type setup */
    addDataSegment() {
        // TODO:
        // this.findFormLoaded.dataSegment = true;
        // setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
        //     let findFormParams = {
        //         "appliesTo": "AM"
        //     };
        //     openDataSegmentFindForm(this, false, findFormParams, this.timeout);
        // }, 0);
    }

    /**Called when user click on Ok button in data segment find form*/
    dataSegmentFindFormGridClickOK(selectedRow) {
        let selectedElements = selectedRow.length > 0 ? selectedRow : null;
        if (selectedElements) {
            for (let i = 0; i < selectedElements.length; i++) {
                let duplicateElement = this.lookUpUIElementById[selectedElements[i].elementId];
                if (duplicateElement) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_DATA_SEGMENT_IN_TAB"), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let newElementToAdd = lodash.cloneDeep(selectedElements[i]);
                    // newElementToAdd.isRequired = 'T';
                    this.prepareElementToDisplay(newElementToAdd);
                    this.adminDrawerView.push(newElementToAdd);
                    this.lookUpUIElementById[newElementToAdd.id] = newElementToAdd;
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = true;
                    this.amTypeDomain.recordEdited = true;
                    this.amTypeDomain.saveDataDisable = false;
                }
            }
        }
    }

    /**Load custom element in screen */
    loadCustomElements() {
        let auditType = this.domain.getAmType();
        let params = {
            "moduleFk":     auditType.amTypeKey,
            "moduleRev":    auditType.typeRev,
            "moduleSn":     this.domain.amRecord ? this.domain.amRecord.amsn : "",
            "businessUnit": this.domain.amRecord ? this.domain.amRecord.businessUnit : "",
            "moduleName":   "AM",
            "screenName":   this.name
        };
        // this.customDataCaptureView = [];
        this.customElementData = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return this.auditProcessService.getAllCustomElements(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.elements && data.elements.length > 0) {
                        this.hasCustomElement = true;
                        this.isCustomElementUpdated = false;
                        for (let i = 0; i < data.elements.length; i++) {
                            data.elements[i].isCustomElement = true;
                            this.prepareElementToDisplay(data.elements[i]);
                            // let index = this.adminDrawerView.findIndex(element => element.id === data.elements[i].id); TODO:
                            let index = 0;
                            if (index === -1) {
                                this.adminDrawerView.push(data.elements[i]);
                            }
                        }
                    }
                }
            });
        }
    }

    updateCustomElementValidations(self) {
        if (self.lookUpUIElementById) {
            for (var key in self.lookUpUIElementById) {
                if (self.lookUpUIElementById[key].isCustomElement) {
                    if ( self.name == "auditIdentification") {
                        if (self.lookUpUIElementById[key].orignalCanFlowOver != self.lookUpUIElementById[key].canFlowOver) {
                            self.lookUpUIElementById[key].orignalCanFlowOver = self.lookUpUIElementById[key].canFlowOver;
                            self.isCustomElementUpdated = true;
                        }
                    }
                }
            }
        }
    }

    /**Call this function for each custom element */
    prepareElementToDisplay(elementToView) {
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = false;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;

        if (this.name == "auditIdentification") {
            elementToView.canFlowOver = elementToView.canFlowOver === "T" ? true : false;
            //copy original value forcanFlowOver
            elementToView.orignalCanFlowOver = lodash.cloneDeep(elementToView.canFlowOver);
        }

        if (this.isFromAmUIConfig) {
            elementToView.typeCodeSetup = true;
            elementToView.typeCodeChangeEvent = () => {
                // this.updateAmType(this); TODO:
            };
        }

        if (elementToView.elementType === 'timeControlled') {
            elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
        }

        if (this.name == "auditIdentification") {
            elementToView.isFlowOverIconVisible = true;
        }

        //Convert String to JSON object
        if (elementToView.attributes) {
            let lData = JSON.parse(elementToView.attributes);
            for (var key in lData) {
                if (key == 'dropdownselection') {
                    elementToView[key] = lData[key].map(element => {
                        return element.trim().length > 0 ? element.trim() : element;
                    });
                } else {
                    elementToView[key] = lData[key];
                }
            }
        }
        elementToView.dataSourceName = 'customElementData';
        elementToView.ngChangeEventName = "dataModified";
        elementToView.zoomMemoEventName = "openZoomMemoForm";
        elementToView.bindValue = elementToView.elementId;
        elementToView.bindValue2 = elementToView.elementId + 'ev2';
        elementToView.bindValue3 = elementToView.elementId + 'ev3';
        if (elementToView.defaultSelectedOption) {
            this.customElementData[elementToView.bindValue] = elementToView.defaultSelectedOption;
        } else {
            this.customElementData[elementToView.bindValue] = null;
        }
        if (elementToView.maxLimitTc) {
            elementToView.minLimitTc = elementToView.minLimitTc ? elementToView.minLimitTc : 0;
            //this.customElementData[elementToView.bindValue4] = elementToView.maxLimitTc;
        }
        if (elementToView.elementType === 'attachmentbarWithTextarea') {
            elementToView.attachmentSettings = this.getAttachmentSettings();
            elementToView.attachmentSaveEvent = () => {
                this[elementToView.ngChangeEventName]();
            };
        }
    }

    getAttachmentSettings() {
        let attachmentSetting = {
            "isViewOnly":          false,
            "moduleType":          "AM",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(attachmentSetting);
        return attachmentSetting;
    }

    /**Get custom element data from DB */
    loadCustomElementsData() {
        let elementIdList = [];
        if (this.lookUpUIElementById) {
            for (var key in this.lookUpUIElementById) {
                if (this.lookUpUIElementById[key] && this.lookUpUIElementById[key].isCustomElement) {
                    elementIdList.push(this.lookUpUIElementById[key].elementId);
                }
            }
        }

        if (this.domain.amRecord && this.domain.amRecord.amsn && elementIdList.length > 0) {
            let params = {
                "elementId":    elementIdList,
                "amsn":         this.domain.amRecord.amsn,
                "screenName":   this.name,
                "businessUnit": this.domain.amRecord.businessUnit
            };
            return this.auditProcessService.getSavedCustomElementDataForAm(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.customElementsData) {
                        this.assignCustomDataToElement(data.customElementsData);
                    }
                }
            });
        }
    }

    /**Assign database data to element to display on screen */
    assignCustomDataToElement ( dataFromDb ) {
        if ( dataFromDb && dataFromDb.length > 0 ) {
            for ( let i = 0; i < dataFromDb.length; i++ ) {
                for ( let key in this.lookUpUIElementById ) {
                    if ( dataFromDb[i].elementId == this.lookUpUIElementById[key].elementId ) {
                        switch ( this.lookUpUIElementById[key].elementType ) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'radiogroup':
                                this.customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].textValue;
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                                if ( dataFromDb[i].textMtsn ) {
                                    this.getMemoTextByMtsn( dataFromDb[i].textMtsn ).then( data => {
                                        this.customElementData[ dataFromDb[i].elementId ] = data.text;
                                        this.lookUpUIElementById[key].memoTextOriginal = lodash.cloneDeep(this.customElementData[ dataFromDb[i].elementId ]);
                                    });
                                } else {
                                    this.customElementData[ dataFromDb[i].elementId ] = "";
                                }
                                if ( dataFromDb[i].attachmentGrp ) {
                                    this.lookUpUIElementById[key].attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                }
                                break;
                            case 'number':
                                this.customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].numberValue;
                                break;
                            case 'date':
                            case 'datetime':
                                this.customElementData[ dataFromDb[i].elementId ] = frmtDateToDate( dataFromDb[i].dateValue );
                                break;
                            case 'timeControlled':
                                this.customElementData[ dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                this.customElementData[ dataFromDb[i].elementId + 'ev2'] = frmtDateToDate( dataFromDb[i].startTime, true );
                                this.customElementData[ dataFromDb[i].elementId + 'ev3'] = frmtDateToDate( dataFromDb[i].endTime, true );
                                break;
                            default:
                                break;
                        }
                    }
                }
            }
        }
    }

    /**Return memotext for mtsn*/
    getMemoTextByMtsn(mtsn: number) {
        let chParams = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'AM',
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return firstValueFrom(this.auditProcessService.getMemoText(chParams)).then(data => {
            if (data) {
                return data;
            }
        });
    }

    /**Save custom element data in DB*/
    saveCustomElementsData() {
        let dataToSave = this.createCustomElemenetDataDto();
        if (this.domain.amRecord.amsn) {
            let params = {
                "customElementsData": dataToSave,
                "loginId":            this.userData.loginId,
                "businessUnit":       this.userData.businessUnit,
                "amsn":               this.domain.amRecord.amsn,
                "screenName":         this.name,
            };
            return this.auditProcessService.saveCustomElementDataForAm(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        } else {
            return this.$q.resolve([]);
        }
    }

    /**Creat custom element data dto for save request*/
    createCustomElemenetDataDto() {
        let customElementDataDTO = [];
        if (this.customElementData) {
            //TODO: Time duration element for AM
            for (let key in this.customElementData) {
                if (key.includes('ev2') && !this.customElementData[key.replace('ev2', '')]) {
                    let newKey = key.replace('ev2', '');
                    this.customElementData[newKey] = "";
                }
                if (key.includes('ev3') && !this.customElementData[key.replace('ev3', '')]) {
                    let newKey = key.replace('ev3', '');
                    this.customElementData[newKey] = "";
                }
            }
            for (let key in this.customElementData) {
                if (!key.includes('ev2') && !key.includes('ev3')) {
                    let data = {} as any; //TODO:
                    data.elementId = key;
                    data.guiElementsFk = this.lookUpUIElementById[key].guiElementsPk;
                    switch (this.lookUpUIElementById[key].elementType) {
                        case 'input':
                        case 'checkbox':
                        case 'dropdown':
                        case 'radiogroup':
                            data.textValue = this.customElementData[key];
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':
                            data.memoText = this.customElementData[key];
                            if (data.memoText != this.lookUpUIElementById[key].memoTextOriginal) {
                                data.isMemoTextChanged = true;
                            }
                            if (this.lookUpUIElementById[key].attachmentSettings && this.lookUpUIElementById[key].attachmentSettings.attachmentGrp) {
                                data.attachmentGrp = this.lookUpUIElementById[key].attachmentSettings.attachmentGrp;
                            }
                            break;
                        case 'number':
                            data.numberValue = Number(this.customElementData[key]);
                            break;
                        case 'date':
                        case 'datetime':
                            data.dateValue = this.customElementData[key] ? frmtDateDetailedToDate(this.customElementData[key], true) : null;
                            break;
                        case 'timeControlled'://TODO
                            // data.startTime = this.customElementData[key + 'ev2']? this.frmtDateDetailedToDate( this.customElementData[key + 'ev2'], true ) : null;
                            // data.endTime = this.customElementData[key + 'ev3']? this.frmtDateDetailedToDate( this.customElementData[key + 'ev3'], true ) : null;
                            // data.elapsedTime = this.customElementData[key]? this.frmtDateDetailedToDate( this.customElementData[key], true ) : null;
                            break;
                        default:
                            break;
                    }
                    customElementDataDTO.push(data);
                }
            }
        }
        return customElementDataDTO;
    }

    /**Save screen to custom elements relation in database */
    updateRecordsToElementsRelation() {
        let elementSpecData = [];
        for (let element in this.lookUpUIElementById) {
            if (this.lookUpUIElementById[element].isCustomElement) {
                let spec = {} as any; //TODO:
                spec.elementId = this.lookUpUIElementById[element].elementId;
                spec.isRequired = this.lookUpUIElementById[element].isRequired ? "T" : "F";
                spec.canFlowOver = this.lookUpUIElementById[element].canFlowOver ? "T" : "F";
                elementSpecData.push(spec);
            }
        }
        if (this.hasCustomElement && this.isCustomElementUpdated) {
            let auditType = this.domain.getAmType();
            let params = {
                "enableDataCapture": true,
                "moduleFk":          auditType.amTypeKey,
                "moduleRev":         auditType.typeRev,
                "moduleName":        "AM",
                "loginId":           this.userData.loginId,
                "elementSpecData":   elementSpecData,
                "screenName":        this.name,
                "businessUnit":      this.userData.businessUnit
            };
            this.auditProcessService.updateRecordsToElementsRelation(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    //
                    this.isCustomElementUpdated = false;
                }
            });
        }
    }

    updateSaveAmType() {
        const params = {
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
                        // this.amTypeDomain.amTypeGridOriginalData = lodash.cloneDeep(this.amTypeGridData); TODO:
                        this.amTypeDomain.currentRecordIndex = this.amTypeDomain.amTypeGridData.length - 1;
                        this.amTypeDomain.currentSelectedRecord = data.amType;
                    } else {
                        this.amTypeDomain.amTypeGridData[this.amTypeDomain.currentRecordIndex] = data.amType;
                        // this.amTypeDomain.amTypeGridOriginalData = lodash.cloneDeep(this.amTypeGridData); TODO:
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
            this.$state.go(stateToGo, params);
            this.domain.stateToReturn = null;
        }
    }

    updateLockStatus(lockSn, lockByOther) {
        this.domain.lockedSn = lockSn;
        this.domain.lockedByOther = lockByOther;
    }

    updateRecordLockWithNewSession(moduleCode, lockSn) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   moduleCode
        };

        return firstValueFrom(this.auditProcessService.updateRecordLockWithNewSession(params)).then(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.recordLock) {
                this.updateLockStatus(data.recordLock.lockSn, false);
            }
        });
    }

    canEditThisRecord(record) {
        let setup = this.domain.amPwadmin;
        let currentLoginId = this.userData.loginId;
        return !(record && setup && currentLoginId && setup.alwAssignedToEditOnly == 'T' && currentLoginId != record.assignedTo);
    }

    generateRecordLockInfoMessage(recordLockInfoObj) {
        let message = !isNullOrEmpty(recordLockInfoObj.recordLockMessage) ? this.getVariMessage(recordLockInfoObj.recordLockMessage) : this.vari[0].RECORD_LOCK_INFO_MESSAGE;
        message = message.replace('%1%', recordLockInfoObj.lockedBy);
        message = message.replace('%2%', recordLockInfoObj.lockedByName);
        message = message.replace('%3%', dateToFrmtDateDetailed(frmtDateToDate(recordLockInfoObj.dateLocked)));

        return message;
    }

    showAuditTrail(a, b) {

    }
}