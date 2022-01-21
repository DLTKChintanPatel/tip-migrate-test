// LINT_TAG EC5B556F77C9E961BA2B83F912E9D1769F62C47C83C840FEA7927B51806EBB97
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../components.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

class DMTypeController extends ComponentController {
    constructor(name, dataService, dmtypedomain, dmtypeservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = dmtypedomain;
        this.dmtypeservice = dmtypeservice;
        this.dataService = dataService;
        this.scope = $scope;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.dmTypeListGridContainer = this.enums.DM_TYPE_LIST_GRID_CONTAINER;
        this.dmTypeListGenericName = this.enums.DM_TYPE_LIST_GRID_GENERIC_NAME;
        this.useHistory = "";
        this.newDMType = false;
        this.domain.allAttachmentBarSettings = [];
        this.messageDialogBoxService = messageDialogBoxService;

        if (this.userData.menuAccessMap.DMfrmDmType651) {
            if (this.userData.menuAccessMap.DMfrmDmType651.accessType == "E") {
                this.domain.viewOnly = false;
                this.domain.createNewDisable = false;
            } else if (this.userData.menuAccessMap.DMfrmDmType651.accessType == "V") {
                this.domain.viewOnly = true;
                this.domain.createNewDisable = true;
            }
        }

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        this.validateUnAuthorizedAccess("DMfrmDmType651", "NOT_AUTHORIZED");

        $scope.$on('tip:logout', () => {
            $log.info(" tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        //this.getNcProcessReportTypeList();
    }

    saveAllChanges() {
        let languageUpdatePromise = Promise.resolve(!this.domain.saveDataDisable);
        if (this.isLanguageEdited()) {
            languageUpdatePromise = this.domain.localizationService.saveChanges();
        }
        if (!this.domain.saveDataDisable) {
            languageUpdatePromise.then(moveForward => moveForward && this.saveData());
        }
    }

    // save data
    saveData() {
        let dmTypeReq = {};
        this.setCommentTextInReqObj(dmTypeReq);

        this.formateDateToFrmtDate();
        if (!this.domain.dmType.dmTypePk) {
            if (!this.domain.dmType.dmTypeCode || this.domain.dmType.dmTypeCode.length < 2) {
                this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_DM_TYPE;
                angular.element("#parentWarningMess").modal("show");
                this.preventWarningMessageClickOk = function () {
                    setTimeout(function () {
                        $("#dmTypeCode").focus();
                    }, 300);
                };
                return;
            } else if (!this.validateDispositionForce()) {
                return;
            }
            dmTypeReq = this.domain.dmType;
            dmTypeReq.dmTypePk = this.domain.dmType.dmTypePk ? this.domain.dmType.dmTypePk : 0;
        } else {
            dmTypeReq.dmTypePk = this.domain.dmType.dmTypePk ? this.domain.dmType.dmTypePk : 0;
            dmTypeReq.businessUnit = this.domain.dmType.businessUnit;
        }
        if (!this.domain.validNotificationTemplate) {
            this.messageDialogBoxService.show(this.getVariMessage("INVALID_NOTIFICATION_TEMPLATE"), this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            let params = this.domain.dmType;
            if (params.dmTypePk === 0) {
                this.newDMType = true;
            } else {
                this.newDMType = false;
            }
            params.useHistory = this.useHistory;
            this.dataService.saveOrUpdateDmType(params).then(data => {
                if (data.data.message == "DUPLICATE_DMTYPE_CODE") {
                    this.warningMessage = this.vari[0].DUPLICATE_DMTYPE_CODE;

                    angular.element("#parentWarningMess").modal("show");
                    this.preventWarningMessageClickOk = null;
                } else if (data.data.message == "DUPLICATE_DMTYPE_CODE_IN_HIST") {
                    this.warningYesNoMessage = this.vari[0].DUPLICATE_DMTYPE_CODE_IN_HIST;
                    angular.element("#warningMessYesNo").modal("show");
                    // this.typeHist = data.data.dmTypeHist;
                    // this.domain.dmType.typeRev = this.typeHist.typeRev;
                    this.clickWarningYes = this.setHistoryToData;
                    this.clickWarningNo = this.saveNoHist;
                } else if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element("#parentWarningMess").modal("show");
                    this.preventWarningMessageClickOk = null;
                } else {
                    if (data.data.dmType) {
                        this.useHistory = "";
                        this.domain.dmType = data.data.dmType;
                        // this.domain.dmType.isCommentRevised = "F";
                        // this.domain.dmType.isAttachmentModified = "F";
                        // this.domain.dmType.commentText ="";
                        this.domain.dmTypeOriginal = angular.copy(this.domain.dmType);
                        if (!this.newDMType) {
                            this.domain.dmTypeListGridData[this.domain.currentRecordIndex] = data.data.dmType;
                            let index = this.domain.originalGridData.findIndex(x => x.dmTypePk === this.domain.dmTypeOriginal.dmTypePk);
                            this.domain.originalGridData[index] = data.data.dmType;
                        } else {
                            this.domain.dmTypeListGridData.push(data.data.dmType);
                            this.domain.currentRecordIndex = this.domain.dmTypeListGridData.length - 1;
                            if (data.data.dmTypesToEdit) {
                                this.userData.allowDenyMap.DMTypesEdit = data.data.dmTypesToEdit;
                            }
                        }
                        this.domain.createNewDisable = false;
                        this.domain.deleteDisable = false;
                        this.domain.saveDataDisable = true;
                        this.domain.edited = false;
                        this.scope.$broadcast('SAVE_CONFIGURATION');
                    }
                }
            });
        });
    }

    cancelData() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.resetDMType();
            this.domain.localizationService.cancelChanges();
            this.useHistory = "";
            this.domain.validNotificationTemplate = true;
            this.scope.$broadcast('CANCEL_DATA');
            this.scope.$broadcast('SELECTED_ROW_CHANGED');
        });
    }

    createNewDMType() {
        this.domain.setDefaults(this.userData);
        this.domain.tempDmType = this.domain.dmType;
        this.dataModified();
        this.$state.go('app.dmtype.dmtypeactivation', { "focus": "dmTypeCode" }, { "reload": 'app.dmtype.dmtypeactivation' });
    }

    deleteRecord() {
        if (this.domain.dmType && this.domain.dmType.dmTypePk > 0) {
            this.warningYesNoMessage = this.vari[0].DELETE_RECORD_CONFIRM;
            angular.element("#warningMessYesNo").modal("show");
            this.clickWarningYes = this.deleteDMType;
            this.clickWarningNo = null;
        }
    }

    deleteDMType() {
        let params = {};
        params.dmTypePk = this.domain.dmType.dmTypePk;
        this.dataService.deleteDmType(params).then(data => {
            if (!data.data.success) {
                if (data.data.message) {
                    this.warningMessage = this.getVariMessage(data.data.message);
                } else {
                    this.warningMessage = this.vari[0].DELETE_FAILED;
                }
                angular.element("#parentWarningMess").modal("show");
            } else {
                if (this.domain.dmTypeListGridData && this.domain.dmTypeListGridData.length > 0) {
                    let rowIndex = this.domain.dmTypeListGridData.indexOf(this.domain.dmType);
                    if (rowIndex > -1) {
                        this.domain.dmTypeListGridData.splice(rowIndex, 1);
                    }
                    let index = this.domain.originalGridData.findIndex(x => x.dmTypePk === this.domain.dmType.dmTypePk);
                    if (index > -1) {
                        this.domain.originalGridData.splice(index, 1);
                    }
                    if (this.domain.originalGridData.length) {
                        if (this.domain.currentRecordIndex > 0) {
                            this.domain.currentRecordIndex--;
                        } else {
                            this.domain.currentRecordIndex = 0;
                        }
                        this.domain.setDMType(this.domain.dmTypeListGridData[this.domain.currentRecordIndex]);
                        this.changeSelectedRow();
                    } else {
                        this.domain.dmType = null;
                    }
                    this.$state.go('app.dmtype.dmtypelist', {}, { "reload": 'app.dmtype.dmtypelist' });
                }
            }
        });
    }

    prevRecord() {
        if (this.domain.dmTypeListGridData && this.domain.dmTypeListGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.dmTypeListGridData[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.dmTypeListGridData && this.domain.dmTypeListGridData.length > 1 && this.domain.currentRecordIndex < this.domain.dmTypeListGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.dmTypeListGridData[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.dmTypeListGridData && this.domain.dmTypeListGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.dmTypeListGridData[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.dmTypeListGridData && this.domain.dmTypeListGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.dmTypeListGridData.length - 1;
            this.setRecord(this.domain.dmTypeListGridData[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.setDMType(record);
        this.isDMTypeModuleViewOnly();
        this.scope.$broadcast('RECORD_CHANGED');
    }

    allowPrev() {
        return (this.domain.dmTypeListGridData && this.domain.saveDataDisable && !this.isLanguageEdited() && this.domain.currentRecordIndex > 0) ? true : false;
    }

    allowNext() {
        return (this.domain.dmTypeListGridData && this.domain.saveDataDisable && !this.isLanguageEdited() && this.domain.currentRecordIndex < (this.domain.dmTypeListGridData.length - 1)) ? true : false;
    }

    dataModified() {
        this.domain.saveDataDisable = false;
    }

    // getNcProcessReportTypeList() {
    //     if (this.domain.dmType && this.domain.dmType.typeCode) {
    //         let params = {
    //             businessUnit: this.domain.dmType.businessUnit
    //         }
    //         this.dataService.getNcProcessReportTypeRecordsList(params).then(data => {
    //             if (data.data.message) {
    //                 this.warningMessage = data.data.message;
    //                 angular.element("#parentWarningMess").modal("show");
    //                 this.preventWarningMessageClickOk = null
    //             }
    //             else {
    //                 this.domain.processReportList = data.data.processReportList ? data.data.processReportList : [];
    //             }
    //         });
    //     }
    // }

    setHistoryToData() {
        this.useHistory = "T";
        // this.saveData();
        let params = {
            "businessUnit":      this.domain.dmType.businessUnit,
            "dmType":            this.domain.dmType.dmTypeCode,
            "getDmTypeFromHist": true
        };
        this.dataService.getDmTypeHistoryList(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.message;
                angular.element("#warningMess").modal("show");
            } else {
                this.domain.dmType = data.data.dmTypeHistList ? data.data.dmTypeHistList[0] : [];
                this.domain.dmType.revision = this.domain.dmType.revision + 1;
                if (data.data.dmTypeExtHistList.length > 0) {
                    this.domain.dmType.dmTypeExt = data.data.dmTypeExtHistList[0];
                } else {
                    this.domain.dmType.dmTypeExt = {
                        "useEmailForDm":        userData.businessUnitObj.useEmailForDm,
                        "notiTempltWarnUser":   'Default DM Escalation Template',
                        "notiTempltEscalation": 'Default DM Escalation Template',
                        "notiTempltReassigned": 'Default DM Notification Template',
                        "requireCompleteCm":    'F'
                    };
                }
                
                delete this.domain.dmType.dmTypeHistPk;
                // this.domain.createNewDisable = true;
                // this.domain.deleteDisable = true;
                // this.domain.saveDataDisable = false;
                this.saveData();
                // this.domain.dmTypeListGridData.push(this.domain.dmType);
                // this.domain.currentRecordIndex = this.domain.dmTypeListGridData.length - 1;
            }
        });
    }

    saveNoHist() {
        this.useHistory = "F";
        let params = {
            "businessUnit":      this.domain.dmType.businessUnit,
            "dmType":            this.domain.dmType.dmTypeCode,
            "getDmTypeFromHist": true
        };
        this.dataService.getDmTypeHistoryList(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.message;
                angular.element("#warningMess").modal("show");
            } else {
                this.domain.dmType.revision = data.data.dmTypeHistList[0].revision + 1;
                delete this.domain.dmType.dmTypeHistPk;
                this.saveData();
            }
        });
    }

    isDMTypeModuleViewOnly() {
        if (this.domain.dmType.dmTypePk != 0 && this.domain.saveDataDisable == true) {
            if (this.domain.accessType != "E") {
                this.domain.createNewDisable = false;
            }
            if (this.domain.accessType != "E" || this.domain.dmType.businessUnit != this.userData.businessUnit) {
                this.domain.screenIsViewOnly = true;
                this.domain.deleteDisable = true;
                this.domain.saveDataDisable = true;
                return true;
            } else {
                this.domain.deleteDisable = false;
                this.domain.saveDataDisable = true;
                this.domain.screenIsViewOnly = false;
                return false;
            }
        } else {
            this.domain.screenIsViewOnly = false;
            return false;
        }
    }

    removeHeadAndBodyTagsFromHTML(memoText) {
        if (memoText) {
            let htmlText = memoText;
            $log.info('Original text :' + htmlText);
            let wrapped = $("<div>" + htmlText + "</div>");
            wrapped.find("meta").remove();
            wrapped.find("title").remove();
            memoText = wrapped.html();
            $log.info('Modified text with Head and Body removed :' + memoText);
            return memoText;
        } else {
            return memoText;
        }
    }

    setCommentTextInReqObj(dmTypeReq) {
        dmTypeReq.isCommentRevised = this.domain.dmType.isCommentRevised;
        if (this.domain.dmType && this.domain.dmType.isCommentRevised == "T") {
            dmTypeReq.commentText = this.removeHeadAndBodyTagsFromHTML(this.domain.dmType.commentText);
        }
    }

    checkGoingIsTotallyNewState() {
        let goingToState = super.getGoingToState();
        if (!goingToState.includes("app.dmtype")) {
            return true;
        }
        return false;
    }

    formateDateToFrmtDate() {
        this.domain.dmType.revisionDate = this.domain.dmType.revisionDate ? this.dateToFrmtDate( this.domain.dmType.revisionDate ) : null;
    }

    formatDate() {
        this.domain.dmType.revisionDate = this.domain.dmType.revisionDate ? this.frmtDateToDate( this.domain.dmType.revisionDate ) : null;
    }

    validateDispositionForce() {
        let isValidationPassed = true;
        if (this.domain.dmType.reqReviewScheduled == "T") {
            if (this.domain.dmType.dmTypeCode === '' || this.domain.dmType.dmTypeCode === null || this.domain.dmType.dmTypeCode === undefined ) {
                this.warningMessage = this.vari[0].PLEASE_ENTER_TYPE_CODE;
                angular.element("#parentWarningMess").modal("show");
                this.preventWarningMessageClickOk = function () {
                    setTimeout(function () {
                        $("#dmTypeCode").focus();
                    }, 300);
                };
                isValidationPassed = false;
            }
            // else if (this.domain.dmType.frequencyNumber === '' || this.domain.dmType.frequencyNumber === null || this.domain.dmType.frequencyNumber === undefined) {
            //     this.warningMessage = this.vari[0].FREQUENCY_TYPE_MANDATE;
            //     angular.element("#parentWarningMess").modal("show")
            //     this.preventWarningMessageClickOk = function () {
            //         setTimeout(function () {
            //             $("#dmTypeCode").focus();
            //         }, 300);
            //     }
            //     return false;
            // }
        }
        return isValidationPassed;
    }

    checkShouldPreventStateChange() {
        let shouldPreventStateChange = false;
        let leavingState = this.leavingState;
        let goingToState = super.getGoingToState();
        let allowedState = [ 'app.dmtype.dmtypeactivation', 'app.dmtype.dmtypecodeusage', 'app.dmtype.dmtypecomments', 'app.dmtype.dmtypeescalation', 'app.dmtype.dmtypeintegration', 'app.dmtype.dmtypevalidation', 'app.dmtype.dmtypevoidrevreassign' ];
        shouldPreventStateChange = (this.domain.edited || !this.domain.saveDataDisable || this.isLanguageEdited()) && (!allowedState.includes(goingToState) || leavingState.startsWith('app.dmtype.dmtypeuiconfig'));
        return shouldPreventStateChange;
    }

    validateNotificationTemplate(field) {
        this.domain.validNotificationTemplate = true;
        if (!this.domain.dmType.dmTypeExt[field]) {
            return;
        }
        let params = {
            "moduleType":   'DM',
            "businessUnit": this.userData.businessUnit
        };
        return this.dataService.getNotificationTemplates(params).then(result => result.data).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let templateList = data.notificationTemplateList ? data.notificationTemplateList : [];
                for (let item of templateList) {
                    if (this.domain.dmType.dmTypeExt[field] == item.description) {
                        return;
                    }
                }
                this.domain.validNotificationTemplate = false;
                this.messageDialogBoxService.show(this.getVariMessage('INVALID_NOTIFICATION_TEMPLATE'), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange": {
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                let shouldPreventStateChange = this.checkShouldPreventStateChange();
                if (shouldPreventStateChange) {
                    event.preventDefault();
                    if (!this.leavingState.startsWith('app.dmtype.dmtypeuiconfig') || !this.domain.saveDataWarningModalActive) {
                        let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                        this.domain.saveDataWarningModalActive = true;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                            .then(() => this.domain.saveDataWarningModalActive = false);
                    }
                }
                doLogout = false; }
                break;
        }
        return doLogout;
    }

    isLanguageEdited() {
        return this.domain.localizationService.edited;
    }

    showWarningMessage(msg) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }
}

export default DMTypeController;
