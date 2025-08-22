// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// TODO: Fix hlog import - import $log from "hlog";
import {ExtendedRiSetup, RiParametersDomain} from './riParameters.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from '../../baseComponent.controller';
import * as lodash from 'lodash';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { RISetupVersionRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rISetupVersionRequestDTO.model';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { RiSetupHistDTO } from 'src/sm_client/app/common/dataservice/dto/riSetupHistDTO.model';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { BusinessUnitOnlyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/businessUnitOnlyRequestDTO.model';
import { RiParametersService } from './riParameters.service';

export class RiParametersCommonController extends BaseComponentController {
    riParametersService: RiParametersService;
    angularDataService: AngularDataService;
    domain: RiParametersDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    hasSavedAttachmentBars: boolean;
    dfltCritStatusOptions: any;
    confirmMessage: string;

    constructor(name: string,riParametersService: RiParametersService,  riParametersDomain: RiParametersDomain, tipSharedService: TipSharedService) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, null, tipSharedService);

        this.domain = riParametersDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.riParametersService = riParametersService;
        // Removed UI-Router reference - replaced with NavigationService
        this.domain.allAttachmentBar = [];
        this.hasSavedAttachmentBars = false;

    }

    onInit () : void{
        super.onInit();
        if (!this.domain.riPwadmin) {
            this.getRiPwadmin();
        }

        if (!this.tipSharedService.stateInfoService.getPreviousState().includes("app.riparameters")) {
            this.domain.clear();
        }
        super.activate();

        let self = this;

        this.subscribeToEventQueueService(this.domain, 'RI_REVISION_HISTORY_RECORD_CHANGED', () => {
            if (!self.tipSharedService.stateInfoService.getCurrentState().includes('revisionhistory')) {
                this.getRiSetupRevision();
            }
        });

        this.domain.isScreenReadOnly = true;
        if (this.userData && this.userData.menuAccessMap["RIfrmRiSetup480"].accessType == 'E') {
            this.domain.isScreenReadOnly = false;
        }

        if (this.domain.loadRevisions) {
            this.getRiSetup().then(() => {
                this.initializeCustomDataFields();
                this.domain.loadRevisionHistoryGrid();
                this.domain.loadRevisions = false;
                this.domain.dispatchEvent('RI_SETUP_LOADED');
            });
        }

        if (!this.tipSharedService.stateInfoService.getCurrentState().includes('revisionhistory')) {
            if (this.domain.loadRiSetupByRevision) {
                this.getRiSetupRevision();
            }
        }
    }

    getRiSetupRevision() : void{
        this.domain.loadRiSetupByRevision = false;
        this.getRiSetupVersion(this.domain.currentSelectedRevision).then(()=>{
            this.domain.dispatchEvent('RI_SETUP_LOADED');
        })
            .catch(() => {
                this.domain.loadRiSetupByRevision = true;
            });
    }

    getRiSetup() : Promise<void> {
        let params : BusinessUnitOnlyRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.riParametersService.getRiSetup(params))
            .then(data => {
                if (data.message) {
                    let message = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.setRiSetup(data.riSetup);
                    this.domain.currentRevisionHistoryIndex = 0;
                    this.domain.currentSelectedRevision = lodash.cloneDeep(data.riSetup);
                    this.domain.currentRiSetupSn = this.domain.currentSelectedRevision.risetupSn;
                    this.domain.revisionHistoryData = lodash.cloneDeep(data.historyList);
                    this.getLatestRevisionSn();
                    this.domain.inspectionLevelList = data.inspectionLevelList;
                    this.domain.autoInspectionList = data.autoInspectionList;
                    this.domain.methodList = data.methodList;
                    this.domain.operationStati = data.operationStati;
                    this.dfltCritStatusOptions = this.domain.operationStati.map(row => row.statusCode);
                }
            });
    }

    initializeCustomDataFields() : void {
        this.domain.currentSelectedRevision.custom1Label = this.domain.currentSelectedRevision.custom1Label || this.getVariMessage['CUSTOM1_LABEL'];
        this.domain.currentSelectedRevision.custom2Label = this.domain.currentSelectedRevision.custom2Label || this.getVariMessage['CUSTOM2_LABEL'];
        this.domain.currentSelectedRevision.custom3Label = this.domain.currentSelectedRevision.custom3Label || this.getVariMessage['CUSTOM3_LABEL'];
        this.domain.currentSelectedRevision.custom1Lock = this.domain.currentSelectedRevision.custom1Lock || 'T';
        this.domain.currentSelectedRevision.custom2Lock = this.domain.currentSelectedRevision.custom2Lock || 'T';
        this.domain.currentSelectedRevision.custom3Lock = this.domain.currentSelectedRevision.custom3Lock || 'T';
    }

    getRiSetupVersion(revisionData: ExtendedRiSetup) : Promise<string> {
        let params : RISetupVersionRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "risetupSn":    this.domain.recordIsEdited ? this.domain.currentRiSetupSn : revisionData.risetupSn,
        };
        return new Promise<string>((resolve, reject) => {
            this.riParametersService.getRiSetupVersion(params).subscribe(data => {
                if (data.message) {
                    let message = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.OK);
                    reject('');
                } else {
                    this.domain.currentSelectedRevision = {
                        ...revisionData,
                        ...data.riSetup,
                    };
                    this.initializeCustomDataFields();
                    this.domain.currentRiSetupSn = this.domain.currentSelectedRevision.risetupSn;
                    resolve('');
                }
            });
        });
    }

    checkNavigationValidity() : boolean {
        return this.domain.recordIsEdited;
    }

    openSaveCancelWarningModal() : void {
        this.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), MESSAGE_DIALOG_BOX.OK);
    }

    valueChanged() {
        if (!this.domain.recordIsEdited) {
            let max: number = 0;
            if (this.domain.revisionHistoryData && this.domain.revisionHistoryData.length) {
                this.domain.revisionHistoryData.forEach(revision => {
                    max = max > revision.risetupSn ? max : revision.risetupSn;
                });
                if (this.domain.currentSelectedRevision.risetupSn < max) {
                    this.showCreateConfirmModal(max + 1);
                } else {
                    this.createRevision(max + 1);
                }
            } else {
                this.createRevision();
            }
        }
        this.domain.recordIsEdited = true;
    }

    showCreateConfirmModal(newRevisionNumber: number) {
        this.confirmMessage = 'SELECTING_A_PREVIOUS_REVISION_WILL_REVERT_ALL_PARAMETERS_TO_MATCH_THE_SETTING_OF_THE_HIGHLIGHTED_EARLIER_REVISION_DO_YOU_WISH_TO_CONTINUE';
        this.confirmMessage = this.getVariMessage(this.confirmMessage);
        this.messageDialogBoxService.show(this.confirmMessage, MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                this.createRevision(newRevisionNumber);
            }
        });
    }

    createRevision(newRevisionNumber = 1) {
        let newList : RiSetupHistDTO[] = [];
        let  newRevision;
        if (this.domain.revisionHistoryData.length) {
            newRevision = lodash.cloneDeep(this.domain.currentSelectedRevision);
            newRevision.risetupSn = newRevisionNumber;
            newRevision.revisedBy = this.userData.loginId;
        } else {
            newRevision = this.getDefaultValue();
            newRevision.risetupSn = 1;
            newRevision.revisedBy = this.userData.loginId;
        }
        newList.push(newRevision);
        this.domain.revisionHistoryData = newList.concat(this.domain.revisionHistoryData);
        this.getLatestRevisionSn();
        this.domain.currentRevisionHistoryIndex = 0;
        this.domain.currentSelectedRevision = newRevision;
        this.domain.recordIsEdited = true;
        this.domain.dispatchEvent('CREATE_RI_PARAMETER_REVISION');
    }

    getLatestRevisionSn() {
        let latestRisetup = this.domain.revisionHistoryData.reduce(this.getMax, null);
        this.domain.latestRiSetupSn = latestRisetup && latestRisetup.risetupSn ? latestRisetup.risetupSn : -1;
    }

    getMax(prev: RiSetupHistDTO, cur: RiSetupHistDTO): RiSetupHistDTO {
        if(!prev && !cur && !prev.risetupSn && !cur.risetupSn) {
            return null;
        } else if(!prev || !prev.risetupSn) {
            return cur;
        } else if(!cur || !cur.risetupSn) {
            return prev;
        } else {
            return prev.risetupSn > cur.risetupSn ? prev : cur;
        }
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordIsEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

    doFocus() {
        if (this.domain.focusId) { //set focus for validation.
            $('#' + this.domain.focusId).focus();
            this.domain.focusId = "";
        }
    }

    isFieldDisabled() {
        return this.domain.isScreenReadOnly;
    }

    isFieldReadOnly() {
        return this.domain.isScreenReadOnly;
    }

    getDefaultValue() {
        let defaultValue = {
            "activateSrcInsp":           'F',
            "prntNonReqInsp":            'F',
            "dispRiNcBthHst":            'B',
            "activateTimeTrac":          'T',
            "activatePurchDetail":       'D',
            "firstReceipt":              'F',
            "forceFiIfFirst":            'F',
            "activateFirstArticle":      'F',
            "forceFiIfFirstArticle":     'F',
            "activateFaiRslt":           'F',
            "notifyFai":                 'F',
            "newFaiMonthsNoReceipts":    '',
            "deactivateFaiForCots":      'F',
            "srStatusNotify":            '',
            "srStatusNotify2":           '',
            "srStatusNotify3":           '',
            "srStatusPrevent":           '',
            "srStatusPrevent2":          '',
            "srStatusPrevent3":          '',
            "dfltContact1":              '',
            "dfltContact2":              '',
            "labelSn":                   0,
            "labelPrompt":               'F',
            "allowLblPrintingStarted":   'F',
            "usingNcTrace":              'T',
            "preventCompleteWoNc":       'F',
            "holdOpenInMrb":             'F',
            "allowNcWoMrb":              'F',
            "activatePurchOutbound":     'F',
            "enableConfigUpdate":        'F',
            "critInstToNc":              'F',
            "critInstHeaderToNc":        'F',
            "critRmrkToNc":              'F',
            "critRmrkHeaderToNc":        'F',
            "outboundArdType":           'D',
            "reqArdOrNc":                'F',
            "ardNumAtTrace":             'F',
            "allowDefectCode":           'T',
            "frcDefectCodeFailCrit":     'N',
            "useProjectToProgram":       'F',
            "allowAutoGenTraceCode":     'F',
            "traceCodeMethod":           'L',
            "lastShortValueUsed":        'AAAAA',
            "useDefIfnoCrit":            'T',
            "noCritCmnt1":               'No Inspection Criteria Exist for this Inspection. Please Contact your Supervisor',
            "autofillRcvrCrit":          'N',
            "statusRequired":            'T',
            "reqResultText":             'N',
            "reqPassFail":               'M',
            "alwPfEdAftMeas":            'P',
            "useSupOrPnCert":            'B',
            "requireSerialMeasurements": 'T',
            "ignoreCritCert":            'T',
            "activatePlanningCheck":     'F',
            "dfltCritStatus":            '',
            "specGrpOrd":                1,
            "commGrpOrd":                1,
            "pgrpGrpOrd":                1,
            "clauseGrpOrd":              1,
            "reqCritApproval":           'F',
            "reqApprovalDiff":           'F',
            "approvalGroup":             '',
            "skipactive":                'F',
            "skipLotReject":             'F',
            "skipLotScrap":              'F',
            "skipLotMrb":                'F',
            "skipLotEmailTo":            '',
            "insertAutoSamp":            'F',
            "allowAllNcSamp":            'F',
            "ncStatusRate":              '',
            "activateSamplingOverride":  'F',
            "numGoodRiSampOverride":     30,
            "numNcStopSampOverride":     1,
            "numBadRiStopSampOverride":  1,
            "riGoodRcpts":               '',
            "riGoodDays":                '',
            "riInitAutoLevel":           '',
            "ncBadQty":                  '',
            "ncBadDays":                 '',
            "dayOverrideTight":          '',
            "excludePn":                 '',
            "z14StopSampling":           'T',
            "z14NumStopSamp":            10,
            "lockoutZCritAql":           'T',
            "lockoutZCritInspLevel":     'T',
            "z14InitSampLvl":            'Z14N',
            "initMinorSampLvl1916":      '',
            "initMajorSampLvl1916":      '',
            "riGoodDays1916":            '',
            "riBadDays1916":             '',
            "sampMthdDflt":              '%',
            "aqlDflt":                   '',
            "inspLevelDflt":             '',
            "asSampMthdDflt":            '%',
            "asAqlDflt":                 '',
            "riDfltInspLevel":           '',
            "asPrcntQtyDflt":            '',
            "inspTypeDflt":              'L',
            "recOrPartPrior":            '',
            "dfltClearDay":              '',
            "defUnits":                  '',
            "country":                   '',
            "countryOfMelt":             '',
            "skipCoOfOrigin":            'F',
            "skipCoOfMelt":              'F',
            "dfltKeyRelVal":             'N/A',
            "ignorePartRev":             'T',
            "substPartRev":              'N/A',
            "autofillManWSup":           'F',
            "useItemMasterPartGroup":    'F',
            "useItemMasterPartFamily":   'F',
            "useItemMasterCommRefNum":   'F',
            "firstRcptKeyRel":           'S',
            "skipLotKeyRel":             'S',
            "autoSampKeyRel":            'S',
            "editExpirDate":             'F',
            "checkPartRev":              'N',
            "forceRiMaintCmnts":         'F',
            "invokeTraceControl":        'P',
            "checkDupPnSn":              'M',
            "reqPoLineNumSi":            'F',
            "reqInspectorAttach":        'F',
            "reqInspectorRemarks":       'N',
            "poInspRequiredValidate":    'N',
            "lockInspectionRequired":    'F',
            "gageValidate":              'O',
            "toolNumbersEntered":        'N',
            "alwDtEntOnLot":             'F',
            "enableRiCriteriaImport":    'F',
            "autoCritExpInstr":          'F',
            "reqApprPriorComplete":      'F',
            "lockPartCritCodeFld":       'F',
            "partCritCodeValidate":      'O',
            "appliesToSiPartCritCode":   'F',
            "lockPartGroupFld":          'F',
            "partGroupValidate":         'O',
            "appliesToSiPartGroup":      'F'
        };
        return defaultValue;
    }

    loadCommentsMemo() {
        return this.getMemoText(this.domain.currentSelectedRevision.commentsMtsn).then(res => {
            this.domain.currentSelectedRevision.commentsText = (res) as string;
            this.domain.actualCommentsText = (res) as string;
        }).catch(err => {
            this.warningMessage = err;
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
        });
    }

    loadPageHeaderMemo() {
        return this.getMemoText(this.domain.currentSelectedRevision.pageHeaderMtsn).then(res => {
            this.domain.currentSelectedRevision.pageHeaderText = (res) as string;
            this.domain.actualPageHeaderText = (res) as string;
        }).catch(err => {
            this.warningMessage = err;
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
        });
    }

    loadPageFooterMemo() {
        return this.getMemoText(this.domain.currentSelectedRevision.pageFooterMtsn).then(res => {
            this.domain.currentSelectedRevision.pageFooterText = (res) as string;
            this.domain.actualPageFooterText = (res) as string;
        }).catch(err => {
            this.warningMessage = err;
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
        });
    }

    getMemoText(mtsn: number) {
        if (!mtsn) {
            return new Promise((resolve, reject) => {
                resolve('');
            });
        }
        return new Promise((res, rej) => {
            if (this.domain.currentSelectedRevision) {
                let riMemoTextRequestDTO = {
                    "moduleType":   "RI",
                    "rStatus":      "A",
                    "mtsn":         mtsn,
                    "businessUnit": this.domain.currentSelectedRevision.businessUnit
                };
                if (riMemoTextRequestDTO.mtsn != null && riMemoTextRequestDTO.mtsn != 0) {
                    this.riParametersService.getMemoText(riMemoTextRequestDTO).subscribe(data => {
                        if (data.message) {
                            rej(this.getVariMessage(data.message));
                        } else {
                            res(data.memoHtml);
                        }
                    });
                } else {
                    res('');
                }
            } else {
                res('');
            }
        });
    }

    getRiPwadmin() {
        let params : pwAdminRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.riParametersService.getRiPwAdmin(params).subscribe(data => {
            if (data.message) {
                let message = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.riPwadmin = data.riPwadmin;
            }
        });
    }

    isLanguageEdited() {
        return this.domain.localizationService.edited;
    }

    showWarningMessage(msg: string) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), MESSAGE_DIALOG_BOX.OK);
    }
}
