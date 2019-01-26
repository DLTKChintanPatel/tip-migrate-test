// LINT_TAG 78CCAE6EC5E42FA3F14E769498B7ECA3D687D557BA5A6714CB1061A3BE2A8AF3
'use strict';
import $log from 'hlog';
import ReceivingInspectionController from '../receivingInspection.controller';
import GridController from '../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig
} from '../../grid/grid.controller';
import { openRiNcHistoryModal } from "../receivingInspectionModals/RiNcHistory/RiNcHistory.controller";
// For handling the common functionality
class RIResultController extends ReceivingInspectionController {
    constructor(name, resultService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, receivingInspectionService) {
        super(name, resultService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope,$timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.resultService = resultService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.receivingInspectionService = receivingInspectionService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.isInspectionComplete = true;
        this.resultAcceptedWarnings = [];
        this.faiPartTypes = [{
            "id": 'D',
            "name": this.vari[0].DETAIL
        }, {
            "id": 'A',
            "name": this.vari[0].ASSEMBLY
        }];
        this.faiFaiTypes = [{
            "id": 'P',
            "name": this.vari[0].PARTIAL
        }, {
            "id": 'F',
            "name": this.vari[0].FULL
        }];

        let self = this;

        $scope.$on('RECEIVING_INSPECTION_RECORD_CHANGED', () => {
            this.loadData();
        });

        $scope.$on('RELOAD_RI_RESULT', () => {
            this.loadData();
        });

        $scope.$on('SAVE_RECEIVING_INSPECTION_CHANGES', () => {
            this.isInspectionComplete = false;
            this.saveRiResult();
        });

        $scope.$on('CANCEL_RECEIVING_INSPECTION_CHANGES', () => {
            this.domain.setFlagChange(false);
            this.domain.modifiedRiIdentRec = angular.copy(this.domain.riIdentRec);
            this.cancelChanges();
            this.loadUILayout();
            this.loadGridData();
            this.loadResultRemarks();
            if(this.quantities) {
                this.clearQuantities();
            }
        });

        this.editAccessBasedOnModuleSetup = this.domain.allowViewEditInspections || (!this.objectIsEmpty(this.domain.currentSelectedRI)  && this.domain.currentSelectedRI.startedBy == this.userData.loginId);
        this.fieldReadOnly = this.domain.isScreenReadOnly || this.objectIsEmpty(this.domain.currentSelectedRI) || !this.editAccessBasedOnModuleSetup;
        this.getAttachmentSettings();
        this.loadUILayout();

        if(!this.objectIsEmpty(this.domain.currentSelectedRI) && (this.objectIsEmpty(this.domain.modifiedRiIdentRec) || this.domain.modifiedRiIdentRec.riRecord.risn != this.domain.currentSelectedRI.risn)) {
            if (this.objectIsEmpty(this.domain.riPwAdmin) || this.objectIsEmpty(this.domain.psPwAdmin)) {
                this.getPwAdmin().then(()=> {
                    this.loadData();
                });
            } else {
                this.loadData();
            }
        } else if (!this.objectIsEmpty(this.domain.currentSelectedRI)) {
            this.loadUILayout();
            this.loadResultRemarks();
            if (this.quantities) {
                this.clearQuantities();
            }
        }
    }

    loadData() {
        let params = {};
        params.risn = this.domain.currentSelectedRI.risn;
        params.businessUnit = this.userData.businessUnit;
        this.receivingInspectionService.getRIIdent(params).then(data => {
            if(data.message) {
                this.showWarningMessages(data.message);
            } else {
                data.riRecord.dateInsp = new Date(data.riRecord.dateInsp);
                this.domain.riIdentRec = data;
                this.domain.modifiedRiIdentRec = angular.copy(data);
                this.loadUILayout();
                this.loadGridData();
                this.loadResultRemarks();
                if (this.quantities) {
                    this.clearQuantities();
                }
            }
        });
    }

    loadUILayout() {
        if(this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord && !this.domain.modifiedRiIdentRec.riRecord.country){
            this.domain.modifiedRiIdentRec.riRecord.country = this.domain.riSetup.country;
        }
        this.defaultUiFields();
        let uiView = this.getUILayoutView();
        if (!this.objectIsEmpty(this.domain.currentSelectedRI)) {
            uiView.forEach(view => {
                this.assignUILayoutDataSources(view);
            });
        }
    }

    getAttachmentSettings() {
        this.inspectorsRemarksSettings = {
            "isViewOnly": this.fieldReadOnly,
            "moduleType": "RI",
            "canInsertAttachment": true,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": "",
            "attachmentGrp": 0,
            "viewingDoc": false,
        };
        this.faiScopeSettings = {
            "isViewOnly": this.fieldReadOnly,
            "moduleType": "RI",
            "canInsertAttachment": true,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": "",
            "attachmentGrp": 0,
            "viewingDoc": false,
        };
        
    }

    loadResultRemarks() {
        this.getMemoText(this.domain.modifiedRiIdentRec.riRecord.lotResultMtsn).then(data => {
            this.domain.modifiedRiIdentRec.riRecord.resultText = data;
            this.domain.riIdentRec.riRecord.resultText = data;
        }).catch(err => {
            this.showWarningMessages(err);
        })
    }

    getMemoText(mtsn) {
        if (!mtsn) {
            return new Promise((resolve, reject) => {
                resolve('');
            });
        }
        return new Promise((res, rej) => {
            if (this.userData) {
                let riMemoTextRequestDTO = {
                    "moduleType": "RI",
                    "rStatus": "A",
                    "mtsn": mtsn,
                    "businessUnit": this.userData.businessUnit
                };
                if (riMemoTextRequestDTO.mtsn != null && riMemoTextRequestDTO.mtsn != 0) {
                    this.receivingInspectionService.getMemoText(riMemoTextRequestDTO).then(data => {
                        if (data.message) {
                            rej(this.vari[0][data.message] ? this.vari[0][data.message] : data.message);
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

    inspectorsRemarksSaveEvent(attachmentGrp) {
        this.domain.modifiedRiIdentRec.riRecord.attachmentGrp = attachmentGrp;
        this.valueChanged();
    }

    drilldownInspectedBy() {
        this.viewInfoDrilldown(this.domain.modifiedRiIdentRec.riRecord.inspBy, this.vari[0].INSPECTED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    // Fai Completion
    faiScopeAttachSaveEvent(attachmentGrp){
        this.riFirstArticle.faiScopeAttachGrp = attachmentGrp;
    }

    openFaiCompletion() {
        let params = {
            risn: this.domain.currentSelectedRI.risn,
            businessUnit: this.userData.businessUnit,
        };
        this.receivingInspectionService.riGetRiFirstArticle(params).then(data => {
            if(data.message) {
                this.showWarningMessages(data.message);
            } else {
                this.riFirstArticle = data.riFirstArticle ? data.riFirstArticle : {};
                this.riFaTrans = data.riFaTrans ? data.riFaTrans : [];
                if (this.riFirstArticle.faiComplete == 'T') {
                    this.isInspectionComplete = true;
                    this.saveRiResult();
                } else {
                    this.initializeFaiCompletion();
                }
            }
        });
    }

    inspectionComplete() {
        if(this.domain.modifiedRiIdentRec.riRecord.qtyOpen > 0) {
            let message = this.getVariMessage('INSPECTION_CANNNOT_BE_COMPLETED_AT_THIS_TIME');
            message.replace('%1%', this.getVariMessage('INSPECTION_OPEN_QTY_GREATER_THEN_ZERO'));
            this.showWarningMessages(message);
            return;
        }
        if (this.domain.modifiedRiIdentRec.riRecord.iitype == 'F' &&
            "T" == this.domain.riSetup.activateFirstArticle) {
                // TODO:
            this.openFaiCompletion();
        } else {
            this.submitSpcData().then(() => {
                this.isInspectionComplete = true;
                this.saveRiResult();
            }).catch((err) => {
            });
        }
    }

    submitSpcData() {
        return new Promise((resolve, reject) => {
            let spcCritSn = [];
            let spcCritSnCount = new Map();
            let promises = []
            for (let result of this.domain.actualCriteriaGridData) {
                if (result.spcCritSn) {
                    if (!spcCritSn.includes(result.spcCritSn)) {
                        spcCritSn.push(result.spcCritSn);
                        spcCritSnCount.set(result.spcCritSn, 1);
                        promises.push(this.initializeSpcSession(result));
                    } else {
                        spcCritSnCount.set(result.spcCritSn, spcCritSnCount.get(result.spcCritSn) + 1);
                    }
                }
            }
            Promise.all(promises).then((sessions) => {
                let sessionMap = new Map();
                promises = [];
                for (let session of sessions) {
                    sessionMap.set(session.spcCritSn, session.sessionSn);
                }
                let iterate = (i) => {
                    if(i < this.domain.actualCriteriaGridData.length) {
                        let result = this.domain.actualCriteriaGridData[i];
                        if (result.spcCritSn) {
                            let countLeft = spcCritSnCount.get(result.spcCritSn);
                            spcCritSnCount.set(result.spcCritSn, countLeft - 1);
                            this.actuallySubmitSpcData(result.spcCritSn, sessionMap.get(result.spcCritSn), result.measure, countLeft).then(() => {
                                iterate(i + 1);
                            }).catch((err) => {
                                reject(err);
                            });
                        } else {
                            iterate(i + 1);
                        }
                    } else {
                        resolve(true);
                    }
                };
                iterate(0);
            }).catch((err) => {
                reject(err);
            });
        });
    }

    initializeSpcSession(result) {
        return new Promise((resolve, reject) => {
            let spcCriteriaParams = {
                critSn: result.spcCritSn,
                businessUnit: this.domain.riIdentRec.riRecord.businessUnit
            }
            this.receivingInspectionService.getSpcCriteria(spcCriteriaParams).then(spcCriteriaData => {
                let params = {
                    spcSession: {
                        //workOrder: this.domain.selectedWorkOrderData.workOrder,
                        operationCode: spcCriteriaData.spcCriteriaList.length > 0 ? spcCriteriaData.spcCriteriaList[0].operationCode : null,
                        partNumber: this.domain.riIdentRec.riRecord.partNumber,
                        partRevision: this.domain.riIdentRec.riRecord.partRevision,
                        machine: 'FROMRI',
                        businessUnit: this.domain.riIdentRec.businessUnit,
                        modLinkSn: this.domain.riIdentRec.risn,
                        modLinkFrom: 'RI'
                    },
                    businessUnit: this.userData.businessUnit,
                    isNew: true
                };
                this.receivingInspectionService.saveOrUpdateSpcSession(params).then(data => {
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            reject(warningMessage);
                        });
                    } else {
                        resolve({ spcCritSn: result.spcCritSn, sessionSn: data.spcSession.sessionSn });
                    }
                });
            });
        });
    }

    actuallySubmitSpcData(critSn, sessionSn, measure, countLeft) {
        return new Promise((resolve, reject) => {
            this.getSpcSetup().then(success => {
                let params = {
                    sessionSn: sessionSn,
                    critSn: critSn,
                    measure: measure,
                    endSubgroup: countLeft <= 1,
                    businessUnit: this.domain.riIdentRec.businessUnit,
                }
                this.receivingInspectionService.registerSpcNumResult(params).then(data => {
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            reject(warningMessage);
                        });
                    } else {
                        if (data.wecoResult) {
                            let rulesViolated = [];
                            if (data.wecoResult.xbar1OutsideZoneA === 'T' || data.wecoResult.range1OutsideZoneA === 'T') {
                                rulesViolated.push(this.vari[0].A_SINGLE_POINT_FALLS_OUTSIDE_THE_3_SIGMA_LIMIT);
                            }
                            if (data.wecoResult.xbar2Of3SuccInZoneA === 'T' || data.wecoResult.range2Of3SuccInZoneA === 'T') {
                                rulesViolated.push(this.vari[0].SUCCESSIVE_POINTS_FALL_IN_ZONE_A_OR_BEYOND_THE_ODD_POINT_MAY_BE_ANYWHERE);
                            }
                            if (data.wecoResult.xbar4Of5SuccInZoneB === 'T' || data.wecoResult.range4Of5SuccInZoneB === 'T') {
                                rulesViolated.push(this.vari[0].SUCCESSIVE_POINTS_FALL_IN_ZONE_B_OR_BEYOND_THE_ODD_POINT_MAY_BE_ANYWHERE);
                            }
                            if (data.wecoResult.xbar8SuccInZoneC === 'T' || data.wecoResult.range8SuccInZoneC === 'T') {
                                rulesViolated.push(this.vari[0].SUCCESSIVE_POINTS_FALL_IN_ZONE_C_OR_BEYOND);
                            }
                            if (data.wecoResult.xbar6ConsTrend === 'T' || data.wecoResult.range6ConsTrend === 'T') {
                                rulesViolated.push(this.vari[0].SIX_CONSECUTIVE_POINTS_TRENDING_UP_OR_DOWN);
                            }
                            if (data.wecoResult.xbar6ConsTrend === 'T' || data.wecoResult.range6ConsTrend === 'T') {
                                rulesViolated.push(this.vari[0].FOURTEEN_CONSECUTIVE_POINTS_TRENDING_UP_OR_DOWN);
                            }
                            if (data.wecoResult.xbar8ConsNotInZoneC === 'T' || data.wecoResult.range8ConsNotInZoneC === 'T') {
                                rulesViolated.push(this.vari[0].MORE_CONSECUTIVE_POINTS_OCCURRING_ON_EITHER_SIDE_OF_THE_CENTER_LINE_AND_DO_NOT_ENTER_ZONE_C);
                            }
                            if (data.wecoResult.xbar15ConsInZoneC === 'T' || data.wecoResult.range15ConsInZoneC === 'T') {
                                rulesViolated.push(this.vari[0].MORE_CONSECUTIVE_POINTS_OCCURRING_IN_THE_ZONE_C);
                            }
                            let rulesViolatedMessage;
                            if (rulesViolated.length > 0) {
                                let rulesViolatedText = rulesViolated[0].join(', ');
                                if (spcSetup.sendShopViolationEmail === 'T' && spcSetup.shopEmailRecipient) {
                                    let params_ = {
                                        loginid: spcSetup.shopEmailRecipient,
                                        businessUnit: this.userData.businessUnit
                                    }
                                    this.loginIdQueryService.getLoginIdQueryResult(params).then(data_ => {
                                        if (data_.message) {
                                            let warningMessage_ = this.vari[0][data_.message] ? this.vari[0][data_.message] : data_.message;
                                            this.messageDialogBoxService.show(warningMessage_, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                                reject(warningMessage_);
                                            });
                                            return;
                                        } else {
                                            if (data_.loginIdList && data_.loginIdList.length > 0) {
                                                self.domain.loginIdGridData = data.loginIdList;
                                                let name = '';
                                                if (data_.firstname) {
                                                    if (data_.lastname) {
                                                        name = `${data_.firstname} ${data_.lastname}`;
                                                    } else {
                                                        name = data.firstname;
                                                    }
                                                } else if (data.lastname) {
                                                    name = data.lastname;
                                                }
                                                if (name) {
                                                    rulesViolatedMessage = this.vari[0].SPC_RULE_VIOLATION_WITH_USER
                                                        .replace('%1%', rulesViolatedText)
                                                        .replace('%2%', spcSetup.shopEmailRecipient)
                                                        .replace('%3%', name);
                                                } else {
                                                    rulesViolatedMessage = this.vari[0].SPC_RULE_VIOLATION_WITH_USER.replace('%1%', rulesViolatedText).replace('%2%', spcSetup.shopEmailRecipient);
                                                }
                                            } else {
                                                rulesViolatedMessage = this.vari[0].SPC_RULE_VIOLATION_WITH_USER.replace('%1%', rulesViolatedText).replace('%2%', spcSetup.shopEmailRecipient);
                                            }
                                        }
                                    });
                                } else {
                                    rulesViolatedMessage = this.vari[0].SPC_RULE_VIOLATION.replace('%1%', rulesViolatedText);
                                }
                                this.messageDialogBoxService.show(rulesViolatedMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                    resolve([]);
                                });
                            } else {
                                resolve([]);
                            }
                        } else {
                            this.messageDialogBoxService.show(this.vari[0].SPC_NO_CRITERIA, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                reject(this.vari[0].SPC_NO_CRITERIA);
                            });
                        }
                    }
                });
            });
        });
    }

    getSpcSetup() {
        return new Promise((resolve, reject) => {
            if (this.spcSetup) {
                resolve(true);
            } else {
                let params = { businessUnit: this.userData.businessUnit };
                this.receivingInspectionService.listSpcSetups(params).then(data => {
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            resolve(false);
                        });
                    } else if (data.spcSetupList.length > 0) {
                        this.spcSetup = data.spcSetupList[0];
                        resolve(true);
                    } else {
                        this.messageDialogBoxService.show(this.vari[0].NO_SPC_SETUP_AVAILABLE, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            resolve(false);
                        });
                    }
                }).catch(err => reject(err));
            }
        });
    }

    initializeFaiCompletion() {
        angular.element('#faiCompletionModal').modal('show');
        this.siteCodeList = this.riFirstArticle ? this.getSiteCode(this.riFirstArticle.vnumber) : [];
        this.initializeFaiMemo();
        if (this.name == 'traceableResultRI') {
            this.initializeFaiCompleteGrid();
        }
    }

    initializeFaiMemo() {
        this.getMemoText(this.riFirstArticle.faiScopeMtsn).then(data => {
            this.timeout(()=>{
                this.scopeMemoText = data;
            }, 0);
            this.actualScopeMemoText = data;
        }).catch(err => {
            this.showWarningMessages(err);
        });
    }

    validateRiResult(fai) {
        let focusId = '';
        let message = '';
        let softUmMessage = '';
        
        if (this.domain.riSetup.reqInspectorRemarks == 'P' && (!this.domain.modifiedRiIdentRec.riRecord.resultText || this.domain.modifiedRiIdentRec.riRecord.resultText == '')) {
            message += this.getVariMessage('INSPECT_REMARKS_HARD') + '\n';
            focusId = 'lotResult';
        }
        
        if (this.domain.riSetup.reqInspectorRemarks == 'M' && !this.resultAcceptedWarnings.includes('lotResult') && (!this.domain.modifiedRiIdentRec.riRecord.resultText || this.domain.modifiedRiIdentRec.riRecord.resultText == '')) {
            softUmMessage += this.getVariMessage('INSPECT_REMARKS_SOFT') + '\n';
            focusId = 'lotResult';
        }

        if (this.domain.riSetup.reqInspectorAttach == 'T' && !this.domain.modifiedRiIdentRec.riRecord.attachmentGrp) {
            message += this.getVariMessage('REQ_ONE_ATTACHMENT') + '\n';
            focusId = 'lotResult';
        }

        if (message) {
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then(res => {
                this.doFocus(focusId);
            });
        } else if (softUmMessage) {
            this.messageDialogBoxService.show(softUmMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.resultAcceptedWarnings.push('lotResult');
                    saveRiResult(fai);
                } else {
                    this.doFocus(focusId);
                }
            });
        }
        return message == '' && softUmMessage == '';
    }

    saveRiResult(fai) {
        if (this.resultAcceptedWarnings.length == 0 && this.isInspectionComplete) {
            this.resultAcceptedWarnings = [];
            this.validateRiResult(fai);
        }
        this.faiSave = fai ? true : false;
        let params = {
            risn: this.domain.modifiedRiIdentRec.riRecord.risn,
            businessUnit: this.domain.modifiedRiIdentRec.riRecord.businessUnit,
            riRecord: this.domain.modifiedRiIdentRec.riRecord,
            inspectorMemoChanged: false,
            transactList: this.domain.modifiedRiIdentRec.transactList,
            userAcceptedWarnings: angular.copy(this.resultAcceptedWarnings),
        };
        this.resultAcceptedWarnings = [];
        if (this.isInspectionComplete || fai) {
            params.completeInspection = true;
        }

        if (this.name == "nonTraceableResultRI") {
            params.riRecord.qtyAccepted = this.quantities.qtyAcceptedNew;
            params.riRecord.qtyRejected = this.quantities.qtyRejectedNew;
            params.riRecord.qtyMrb = this.quantities.qtyMrbNew;
            params.riRecord.qtyScrap = this.quantities.qtyScrapNew;
            params.riRecord.qtyDestroyed = this.quantities.qtyDestroyedNew;
            params.riRecord.qtyOpen = this.quantities.qtyOpenNew;
        }
        params.riRecord.dateInsp = this.dateToFrmtDate(new Date(params.riRecord.dateInsp));
        if (this.domain.modifiedRiIdentRec.riRecord.resultText != this.domain.riIdentRec.riRecord.resultText) {
            params.inspectorMemoText = this.domain.modifiedRiIdentRec.riRecord.resultText;
            params.inspectorMemoChanged = true;
        }
        if(fai){
            params.riFirstArticle = this.riFirstArticle;
            params.faiScopeMemoChanged = false;
            if (this.actualScopeMemoText != this.scopeMemoText){
                params.faiScopeMemoText = this.scopeMemoText;
                params.faiScopeMemoChanged = true;
            }
            params.faTransList = this.riFaTrans;
        }
        this.receivingInspectionService.saveRiResult(params).then(data=> {
            if(data.message) {
                this.handleValidationErrors(data.message,fai);
            } else {
                this.domain.setFlagChange(false);
                this.scope.$broadcast('RELOAD_RI_RESULT');
            }
        });
    }

    openRiNcHistoryModal(){
        openRiNcHistoryModal();
    }

    showWarningMessages(message) {
        message = this.vari[0][message] ? this.vari[0][message] : message;
        return this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    // RI Record validation
    handleValidationErrors(message) {
        let errors;
        let isJson = true;
        let self = this;
        try {
            errors = JSON.parse(message);
        } catch (e) {
            isJson = false;
        }
        if (message.indexOf("exception") >= 0 || !isJson) {
            if (this.vari[0][message]) {
                this.warningMessage = this.vari[0][message];
            } else {
                this.warningMessage = message;
            }
            angular.element('#riresultwarningmodal').modal('show');
        } else {
            this.domain.focusId = "";
            let validData = true;
            this.domain.savedDataConfirmMsgs = [];
            this.resultAcceptedWarnings = [];

            let str = "";
            let errorMsg = "";
            let ekey = "";
            let dkey = "";

            Object.keys(errors).forEach(key => {
                let valType = errors[key][0];
                if (valType == 'V' || valType == 'N') {
                    validData = false;
                    ekey = errors[key][1];
                    str = self.vari[0][ekey];
                    dkey = self.domain.displayLabelID[key];
                    if (ekey == "CANNOT_COMPLETE_INSP_WITH_NO_CRIT_STATUS" || ekey == "CANNOT_COMPLETE_INSP_WITH_FAILED_CRIT") {
                        errorMsg += (str.replace("%1%", key) + '\n');
                    } else {
                        errorMsg += (str.replace("%1%", self.vari[0][dkey]) + '\n');
                    }
                    if (self.domain.focusId == "") {
                        self.domain.focusId = key;
                    }
                } else {
                    ekey = errors[key][1];
                    let pair = [key, ekey];
                    self.domain.savedDataConfirmMsgs.push(pair);
                }
            });

            if (!validData) {
                // If there are Errors, user cannot continue.
                this.domain.savedDataConfirmMsgs = [];
                this.warningMessage = errorMsg;
                angular.element('#riresultwarningmodal').modal('show');
            } else {
                // If there are Warnings, user must accept them to continue
                if (this.domain.savedDataConfirmMsgs != []) {
                    this.showNextWarningMessage();
                }
            }
            this.scope.$broadcast('RECEIVING_INSPECTION_INITIALIZE_LAYOUT');
        }
    }

    showNextWarningMessage() {
        if (this.domain.savedDataConfirmMsgs.length) {
            let key = this.domain.savedDataConfirmMsgs[0][0];
            let ekey = this.domain.savedDataConfirmMsgs[0][1];
            let dkey = this.domain.displayLabelID[key];

            this.domain.focusId = key;
            let createWarningMessage = this.vari[0][ekey];
            createWarningMessage = createWarningMessage.replace("%1%", this.vari[0][dkey]);
            this.confirmMessage = createWarningMessage;
            angular.element('#riresultconfirmmodal').modal('show');
        } else {
            this.domain.focusId = "";
            this.saveRiResult(this.faiSave);
        }
    }

    confirmModalClickYes() {
        var self = this;
        let index = this.domain.savedDataConfirmMsgs.findIndex(function (element) {
            return element[0] == self.domain.focusId;
        });

        if (index > -1) {
            this.domain.savedDataConfirmMsgs.splice(index, 1);
            this.resultAcceptedWarnings.push(this.domain.focusId);
        }
        this.showNextWarningMessage();
    }

    confirmModalClickNo() {
        this.doFocus();
    }

    warningClickOk() {
        this.doFocus();
    }

}

export default RIResultController;
