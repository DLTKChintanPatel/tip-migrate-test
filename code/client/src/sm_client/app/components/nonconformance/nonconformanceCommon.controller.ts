import { UIRouter } from "@uirouter/core";
import lodash from "lodash";
import DataService from "../../common/dataservice/dataService";
import { NotificationService } from "../../common/notification/notification.svc";
import { StateInfoService } from "../../common/stateInfoService/stateInfoService.service";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from "../baseComponent.controller";
import NonconformanceDomain from "./nonconformance.domain";
import NonconformanceService from "./nonconformance.service";
import { generateRecordLockInfoMessage } from "../../utils/recordLockUtils";
import { firstValueFrom } from "../../utils/observableUtils";
import { RecordLockingRequestDTO } from "../../common/dataservice/dto/recordLockingRequestDTO.model";
import { NonconformanceDTO } from "../../common/dataservice/dto/nonconformanceDTO.model";
import { NonconformanceGetRequestDTO } from "../../common/dataservice/dto/nonconformanceGetRequestDTO.model";
import { Nonconform } from "../../common/dataservice/domain/nonconform.model";
import { RecordLockStatusDTO } from "../../common/dataservice/dto/recordLockStatusDTO.model";
import { showModal } from "../../utils/htmlComponentUtils";
import { NcCostPopupRequestDTO } from "../../common/dataservice/dto/ncCostPopupRequestDTO.model";
import { GDllForms } from "../../common/dataservice/domain/gDllForms.model";
import { NcCostPopup } from "../../common/dataservice/domain/ncCostPopup.model";
import $log from 'hlog';
import { LazyLoadedChildHelper } from "../../sharedTools/LazyLoadedChildHelper";
import { TipInfoDrilldownComponent } from "../common/tipInfoDrilldown/tipInfoDrilldown.component";
import { InfoDrilldownRequestDTO } from "../../common/dataservice/dto/infoDrilldownRequestDTO.model";
import { TipSfeClockComponent } from "../common/tipSfeClockAngular/tipSfeClock.component";
import { Ncline } from '../../common/dataservice/domain/ncline.model';
import { NclineD } from '../../common/dataservice/domain/nclineD.model';
import { NclineC } from '../../common/dataservice/domain/nclineC.model';
import { NclineCls } from '../../common/dataservice/domain/nclineCls.model';


export type NcLineItem = Ncline | NclineD | NclineC | NclineCls;
export class NonconformanceCommonController extends BaseComponentController {
    siState: string;
    ncRecord: Nonconform;
    ncLineItem: any;
    gDllFormsRec: GDllForms;
    popup67Obj: NcCostPopup;
    infoDrillDown: LazyLoadedChildHelper<TipInfoDrilldownComponent> = new LazyLoadedChildHelper();
    tipSfeClockComponent: LazyLoadedChildHelper<TipSfeClockComponent> = new LazyLoadedChildHelper();;
    goingToStateWithoutSaving: string;
    goingToStateParam: any;
    alreadyWarnedForClockOn: boolean;
    doExtendChecks: boolean;
    defaultContacts: any[];
	constructor(public name: string, public dataService: DataService, public uiRouter: UIRouter,
		public domain: NonconformanceDomain, public tipSharedService: TipSharedService,
		public notificationService: NotificationService, public nonconformanceService: NonconformanceService, public stateInfoService: StateInfoService) {
		
			super(name, dataService, uiRouter, domain, tipSharedService);

			// if ( this.userData.moduleId == this.enums.MODULE_NAME.SFE ) {
			// 	this.scope.$emit('SFE_SPLITTER_LOAD');
			// }
	
			//Clearing process report type lists so that they are freshly fetched when visiting from different screen.
			if (!this.stateInfoService.getPreviousState().includes("app.shopfloorexecution.sfenonconformance")
					&& !this.stateInfoService.getPreviousState().includes("app.nonconformance")) {
				this.domain.clearProcessReportTypeLists();
			}
			
			 if (!this.domain.startMs) {
				this.domain.startMs = this.dataService.getStartMs();
			}
			this.domain.isShopFloorNc = this.stateInfoService.getCurrentState().includes('shopfloorexecution');
			this.domain.externalCreateFlag = (!this.domain.isShopFloorNc);
			this.domain.allAttachmentBarComponents = [];
			this.domain.updateTcModalRecord = {};
			this.domain.isNcUpdating = false;
			this.domain.isNcCreating = false;
			this.domain.isCustomDataLoading = false;
			this.domain.userHasEditAccess = this.getUserHasEditAccess();
			this.domain.userHasViewAccessNcType = this.getUserHasViewAccess();
			this.domain.relatedNcTypeAllowsEdit = this.getNcTypeAllowEdit();
			this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation();
	}

    getUserHasEditAccess(): boolean {
        return (!this.objectIsEmpty(this.userData.menuAccessMap.NCfrmNcProcess65) && this.userData.menuAccessMap.NCfrmNcProcess65.accessType == 'E')
            && !this.isShopFloorNcViewOnly();
    }

    getNcTypeAllowEdit(): boolean {
        return (!this.domain.getNcData() || !this.domain.getNcData().ncRecord
                    || this.userData.allowDenyMap.NCTypesEdit.includes(this.domain.getNcData().ncRecord.ncType));
    }

    getUserHasViewAccess(): boolean {
        return (!this.objectIsEmpty(this.userData.menuAccessMap.NCfrmNcType372) && this.userData.menuAccessMap.NCfrmNcType372.accessType == 'V');
    }

    isShopFloorNcViewOnly(): boolean {
        return this.domain.isShopFloorNc && lodash.get(this, 'userData.menuAccessMap.SFEfrmSfeProcess822.accessType', 'V') !== 'E';
    }

    dataModified(): void {
        if ( this.domain.ncRecord.ncsn) {
            this.domain.isNcUpdating = true;
            //Lock the record
            if (this.domain.lockedNcsn != this.domain.ncRecord.ncsn) {
                this.lockNc(this.domain.ncRecord.ncsn);
            }
        }
    }

    lockNc(ncsn: number): Promise<RecordLockStatusDTO> {
        if (ncsn) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "ncsn":         ncsn,
            };

            return firstValueFrom(this.nonconformanceService.nonconformanceLock(params)).then( data => {
                if (data && data && data.lockStatus) {
                    if (data.lockStatus.lockedBy == this.userData.loginId) {
                        this.domain.recordLockStatusMessage = generateRecordLockInfoMessage(this.vari, data.lockStatus);
                        if (data.lockStatus.lockedInOtherSession === 'T') {
                            return this.tipSharedService.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    return this.updateRecordLockWithNewSession("NC", ncsn).then(() => {
                                        return data.lockStatus;
                                    });
                                } else {
                                    this.updateLockStatus(0, true);
                                }
                                return data.lockStatus;
                            });
                        } else {
                            this.updateLockStatus(ncsn, false);
                        }
                    } else {
                        this.domain.recordLockStatusMessage = generateRecordLockInfoMessage(this.vari, data.lockStatus);
                        this.updateLockStatus(0, true);
                    }
                    return data.lockStatus;
                }

                return null;
            });
        }
    }

    updateRecordLockWithNewSession(moduleCode: string, lockSn: number): Promise<void> {
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   moduleCode
        };

        return firstValueFrom(this.nonconformanceService.updateRecordLockWithNewSession(params)).then(data => {
            if (data) {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.recordLock) {
                    this.updateLockStatus(data.recordLock.lockSn, false);
                }
            }
        });
    }

    updateLockStatus(lockSn: number, lockByOther: boolean) {
        this.domain.lockedNcsn = lockSn;
        this.domain.lockedByOther = lockByOther;
    }

    navigateToIdentification(params, reload?: boolean) {
        // this.$state.go('app.nonconformance.ncidentification', params);
        this.navigateToPage('ncidentification', params, reload);
    }

    navigateToPage(pageName: string, params?: any, reloadPage?: boolean) {
        let pagePath = this.stateInfoService.getCurrentState();
        if (pagePath.indexOf('app.nonconformance') != -1) {
            pagePath = 'app.nonconformance.' + pageName;
        } else {
            pagePath = 'app.shopfloorexecution.sfenonconformance.sfe' + pageName;
        }
        //If menu item access is 'N' for goingTo state then keep the user in same screen
        if ((pageName == 'nccausecorrectiveaction' || pageName == 'sfenccausecorrectiveaction') && (this.objectIsEmpty(this.userData.menuAccessMap.NCtsCauseCorrect349) || this.userData.menuAccessMap.NCtsCauseCorrect349 == 'N')) {
            this.uiRouter.stateService.go(this.stateInfoService.getCurrentState(), {}, { "reload": this.stateInfoService.getCurrentState() });
            return;
        }
        if ((pageName == 'ncdisposition' || pageName == 'sfencdisposition') && (this.objectIsEmpty(this.userData.menuAccessMap.NCtsDisposition349) || this.userData.menuAccessMap.NCtsDisposition349 == 'N')) {
            this.uiRouter.stateService.go(this.stateInfoService.getCurrentState(), {}, { "reload": this.stateInfoService.getCurrentState() });
            return;
        }
        if ((pageName == 'ncapprovals' || pageName == 'sfencapprovals') && (this.objectIsEmpty(this.userData.menuAccessMap.NCtsApprovals349) || this.userData.menuAccessMap.NCtsApprovals349 == 'N')) {
            this.uiRouter.stateService.go(this.stateInfoService.getCurrentState(), {}, { "reload": this.stateInfoService.getCurrentState() });
            return;
        }
        if ((pageName == 'ncclosure' || pageName == 'sfencclosure') && (this.objectIsEmpty(this.userData.menuAccessMap.NCtsClosure349) || this.userData.menuAccessMap.NCtsClosure349 == 'N')) {
            this.uiRouter.stateService.go(this.stateInfoService.getCurrentState(), {}, { "reload": this.stateInfoService.getCurrentState() });
            return;
        }
        //If menu item access is not 'N' then take user to next screen
        if (reloadPage) {
            this.uiRouter.stateService.go(pagePath, params, { "reload": pagePath });
        } else {
            this.uiRouter.stateService.go(pagePath, params);
        }
    }
    
    getNc(row): Promise<NonconformanceDTO> {
        if (row) {
            if (!row.isNcViewOnly) {
                row.isNcViewOnly = (
                    !this.domain.userHasEditAccess ||
                    !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, row.ncWhoResp, this.enums.MODULE_NAME.NC)) ? true : false ||
                    !this.domain.relatedNcTypeAllowsEdit;
            }
            let request: NonconformanceGetRequestDTO = {
                "loginId":        this.userData.loginId,
                "businessUnit":   this.userData.businessUnit,
                "ncsn":           row.ncsn,
                "ncnumber":       row.ncNumber,
                "securityGroups": this.userData.securityGroups,
                "isNcViewOnly":   row.isNcViewOnly
            };
            return firstValueFrom(this.nonconformanceService.getNcRecord(request));
        }
    }

    getNCLine(lines, currentLetter: string) {
        if (currentLetter != '') {
            if (lines && lines.length > 0) {
                return lines.find(line => line.ncLetter === currentLetter);
            }
        }
        return {};
    }

    getNCLineIndex(lines, currentLetter: string) {
        if (lines && lines.length > 0) {
            for (let i = 0; i < lines.length; i++) {
                return lines.findIndex(line => line.ncLetter === currentLetter);
            }
        }
        return -1; //Line doesn't exist
    }

    getLetterFromNumber(currentNumber: number): string {
        if (currentNumber < 0) {
            return '';
        }
        let firstLetter = currentNumber / 26 < 1 ? '' : String.fromCharCode((currentNumber / 26) + 64);
        let secondLetter = String.fromCharCode((currentNumber % 26) + 65);
        return firstLetter + secondLetter;
    }

    getNumberFromLetter(letter: string) {
        if (letter.length > 1) {
            return (letter.charCodeAt(0) - 64) * 26 + letter.charCodeAt(1) - 65;
        } else {
            return letter.charCodeAt(0) - 65;
        }
    }

    getHighestNCLine(lines) {
        if (lines && lines.length > 0) {
            let largestNCLineIndex = 0;
            for (let i = 0; i < lines.length; i++) {
                if (this.getNumberFromLetter(lines[i].ncLetter) > this.getNumberFromLetter(lines[largestNCLineIndex].ncLetter)) {
                    largestNCLineIndex = i;
                }
            }
            return lines[largestNCLineIndex];
        }
        return {};
    }

    getMessageOrException(message: string) {
        if (message) {
            if (message.indexOf("exception") >= 0) {
                return message;
            } else {
                return this.getVariMessage(message);
            }
        } else {
            return null;
        }
    }
    
    unlockNc(ncsn: number, cleanup?: boolean, hideLoadPanel?: boolean) {
        // if ( this.domain.lockedNcsn != 0 ) {
        if (ncsn != 0) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "ncsn":         ncsn,
                "moduleCode":   "NC"
            };

            this.nonconformanceService.unlockNc(params, cleanup);
            this.domain.lockedNcsn = 0;
        }
    }

    checkRecordLockStatus(ncsn: number) {
        this.domain.lockedByOther = false;
        this.domain.recordLockStatusMessage = "";
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       ncsn,
            "moduleCode":   "NC"
        };
        return firstValueFrom(this.nonconformanceService.recordLockStatus(params)).then( data => {
            if (data) {
                if ( data.isLocked && data.lockedBy != this.userData.loginId) {
                    this.domain.recordLockStatusMessage = generateRecordLockInfoMessage(this.vari, data);
                    this.updateLockStatus(0, true);
                } else if ( data.isLocked && data.lockedBy == this.userData.loginId) {
                    this.domain.recordLockStatusMessage = generateRecordLockInfoMessage(this.vari, data);
                    if (data.lockedInOtherSession === 'T') {
                        return this.tipSharedService.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                return this.updateRecordLockWithNewSession("NC", ncsn).then(() => {
                                    return data;
                                });
                            } else {
                                this.updateLockStatus(0, true);
                            }
                            return data;
                        });
                    } else {
                        this.updateLockStatus(ncsn, false);
                    }
                } else {
                    this.updateLockStatus(0, false);
                }
                return data;
            }

            return null;
        });
    }
    
    onNotificationArrived(data, setScreenViewOnlyMethod: Function) {
        if ( data.isLocked && data.lockedBy != this.userData.loginId) {
            setScreenViewOnlyMethod(true);
            let message = generateRecordLockInfoMessage(this.vari, data);
            this.domain.recordLockStatusMessage = lodash.cloneDeep(message);
            this.domain.lockedByOther = true;
            this.domain.lockedNcsn = 0;
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (data.isLocked && data.lockedBy == this.userData.loginId) {
            this.handleRecordLockForSameUserOnNotificationArrived(data, "NC", {
                "showPromptIfLockedInOtherSession": true,
                "messageDialogBoxService":          this.tipSharedService.messageDialogBoxService,
                "handleLockInSameSession":          () => {
                    this.updateLockStatus(data.lockSn, false);
                },
                "handleLockInOtherSession": () => {
                    setScreenViewOnlyMethod(true);
                    this.updateLockStatus(0, true);
                },
                "onClickOkInPrompt": () => this.resetEditFlags()
            });
        }
    }

    saveAndCleanup(request, cleanup) {
        this.ncDataWasSaved();
        return this.dataService.saveAndCleanupNc(request, cleanup);
    }

    resetEditFlags() {
        this.domain.isNcUpdating = false;
        this.domain.isNcCreating = false;
        this.domain.isNcCreateInit = false;
    }

    ncDataWasSaved() {
        this.domain.isNcCreating = false;
        this.domain.isNcCreateInit = false;
        this.domain.isNcUpdating = false;
        this.domain.ncTypeModified = false;
        if (this.domain.ncData && this.domain.ncData.ncRecord && this.domain.ncData.ncRecord.ncsn) {
            this.unlockNc(this.domain.ncData.ncRecord.ncsn);
        }
        if ( this.siState != 'app.shopfloorexecution.sfetestinspect.sfetestinspectnccreate' ) { //Do not refresh data if coming from T/I
            if (this.domain.externalDomain) {
                this.domain.externalDomain.refreshData = true;
            }
        }
    }

    setHeaderInfo(rowData: Nonconform): void {
        if (rowData) {
            this.domain.headerInfo.revision = rowData.revision;
            this.domain.headerInfo.ncRev = rowData.ncRev;
            this.domain.headerInfo.ncStatus = rowData.ncStatus;
            this.domain.headerInfo.ncType = rowData.ncType;
            this.domain.headerInfo.ncTypeRev = rowData.ncTypeRev;
            this.domain.headerInfo.whoModified = rowData.whoModified;
            this.domain.headerInfo.dateModified = rowData.dateModified;
            this.domain.headerInfo.ncWhoResp = rowData.ncWhoResp;
            this.domain.headerInfo.ncSupplier = rowData.ncSupplier;
            this.domain.headerInfo.siteCode = rowData.siteCode;
            this.domain.headerInfo.businessUnit = rowData.businessUnit;
            this.domain.headerInfo.modLinkFrom = rowData.modLinkFrom ? rowData.modLinkFrom + ' ' + this.getPaddedSn(rowData.modLinkSn) : "";
            this.domain.headerInfo.ncnumber = (rowData.ncNumber ? rowData.ncNumber : rowData.ncnumber);
            this.domain.headerInfo.ncsn = rowData.ncsn;
            this.domain.headerInfo.ncSubscriptionNcsn = rowData.ncsn;
            this.domain.headerInfo.keyDataNcsn = rowData.ncsn;
        }
    }

    emptyHeaderInfo(): void {
        this.domain.headerInfo = {}
    }

    getPaddedSn(ncsn: number): string {
        if (ncsn != null) {
            let padding = "00000000";
            let paddedNcsn = padding.substring(ncsn.toString().length) + ncsn;
            return paddedNcsn;
        } else {
            return "";
        }
    }

    openPopup67() {
        this.getNcPopup67Data();
        showModal("#popUp67Modal");
    }

    updateDecimalPlace(popupObjectField) {
        if (this.popup67Obj[popupObjectField]) {
            this.popup67Obj[popupObjectField] = this.popup67Obj[popupObjectField].toFixed(1).replace(/(\.0+|0+)$/, '');
            this.popup67Obj[popupObjectField] = Number(this.popup67Obj[popupObjectField]);
        }
    }

    updateDecimalPlace2(popupObjectField) {
        if (this.popup67Obj[popupObjectField]) {
            this.popup67Obj[popupObjectField] = this.popup67Obj[popupObjectField].toFixed(2).replace(/(\.0+|0+)$/, '');
            this.popup67Obj[popupObjectField] = Number(this.popup67Obj[popupObjectField]);
        }
    }

    costOfUnitChanged() {
        if (this.popup67Obj.scrapRejectUnitCost) {
            let scrapRejectUnitCost = this.popup67Obj.scrapRejectUnitCost.toFixed(2).replace(/(\.0+|0+)$/, '');
            this.popup67Obj.scrapRejectUnitCost = Number(scrapRejectUnitCost);
        }
        if (this.popup67Obj.scrapRejectUnitCost && this.popup67Obj.scrapRejectTotalUnits) {
            this.popup67Obj.scrapRejectTotalCost = this.popup67Obj.scrapRejectUnitCost * this.popup67Obj.scrapRejectTotalUnits;
            if (this.popup67Obj.scrapRejectTotalCost) {
                this.popup67Obj.scrapRejectTotalCost = Number(this.popup67Obj.scrapRejectTotalCost);
            }
        } else if (this.popup67Obj.scrapRejectTotalCost) {
            this.popup67Obj.scrapRejectTotalCost = null;
        }
    }

    getNcPopup67Data() {
        let params: NcCostPopupRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "ncsn":         this.ncRecord.ncsn,
            "ncLetter":     this.ncLineItem.ncLetter,
            "lineNumber":   this.ncLineItem.lineNumber
        };
        this.nonconformanceService.getNcPopup67Data(params)
            .subscribe(data => {
                $log.info('NcPopup67Data: ', data);
                if (data.message) {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gDllFormsRec = data.gDllFormsRec;
                    this.popup67Obj = data.ncCostPopup;
                }
            });
    }

    updateNcCostPopupData() {
        if (this.ncLineItem.popupComplete == 'F') {
            this.ncLineItem.popupComplete = 'T';
            this.dataModified();
        }
        let params = { ...this.popup67Obj };
        this.dataService.updateNcCostPopupData(params)
            .then(data => {
                $log.info('popUp75PnList: ', data);
                if (data.data.message) {
                    let warningMessage = data.data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
    }

    showInfoDrillDown(caption: string, params: InfoDrilldownRequestDTO): void {
        this.infoDrillDown.loadComponent()
            .then(element => {
                element.showInfoDrilldown(caption, params);
            })
    }

    clearSelectedLetterAndLine(): void {
        this.domain.currentSelectedLine = -1;
        this.domain.currentSelectedLetter = "";
    }

    getClockState(): void {
        this.tipSharedService.angularDataService.getSfeClockState().subscribe(data => {
            $log.info('getClockState: ', data);
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.sfeClockState = data.clock;
                this.domain.externalDomain.sfeClockState = data.clock;
            }
        });
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                if (transitionInfo) {
                    this.goingToStateWithoutSaving = transitionInfo.goingToState;
                    this.goingToStateParam = transitionInfo.goingToStateParams;
                    if (this.domain.isShopFloorNc &&
                        !this.alreadyWarnedForClockOn &&
                        (this.goingToStateWithoutSaving.includes("app.shopfloorexecution.sfenonconformance"))) {
                            this.doExtendChecks = true;
                            this.tipSfeClockComponent.loadComponent().then(element => {
                                element.runClockOn( this.userData.loginId, this.domain.externalDomain, this).then(result => {
                                    this.alreadyWarnedForClockOn = true;
                                    if (result.clockedOn) {
                                        this.getClockState();
                                    }
                                    setTimeout(() => {
                                        this.uiRouter.stateService.go(this.goingToStateWithoutSaving, this.goingToStateParam);
                                    }, 100);
                                });
                            });
                            break;
                    } else {
                        super.cleanup();
                        $log.info("goingtostate=", transitionInfo.goingToState);
                        // this.saveData();
                        if ((!transitionInfo.goingToState.includes("app.nonconformance"))) {
                            if (this.domain.getNcData() && this.domain.getNcData().ncsn > 0) {
                                this.unlockNc(this.domain.getNcData().ncsn, true);
                            }
                        }
                        doLogout = false;
                    }
                    break;
                }
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler": {
                break;
            }
            case "tip:logout": {
                $log.info("unloadHandler");
                super.cleanup();
                if (this.domain.getNcData() && this.domain.getNcData().ncsn > 0) {
                    this.unlockNc(this.domain.getNcData().ncsn, true);
                }
                doLogout = false;
                break;
            }
        }
        return doLogout;
    }

}