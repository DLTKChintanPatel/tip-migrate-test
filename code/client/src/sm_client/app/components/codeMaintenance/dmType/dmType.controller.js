// LINT_TAG 5468151025425FC517B2538219454F2681803FDAD5D9EEFE8CBD2FC5FBACCC44
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../components.controller';

class DMTypeController extends ComponentController {
    constructor(name, dataService, dmtypedomain, dmtypeservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = dmtypedomain;
        this.dmtypeservice = dmtypeservice;
        this.dataService = dataService;
        this.ncscope = $scope;
        this.Scope = $scope.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.dmTypeListGridContainer = this.enums.DM_TYPE_LIST_GRID_CONTAINER;
        this.dmTypeListGenericName = this.enums.DM_TYPE_LIST_GRID_GENERIC_NAME;
        this.useHistory = false;
        this.newDMType = false;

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

        $scope.$on('tip:logout', () => {
            $log.info("ncCauseCorrective tip:logout");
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

    // save data
    saveData() {
        let dmTypeReq = {};
        this.setCommentTextInReqObj(dmTypeReq)
        // this.ncscope.$broadcast('SAVE_DATA');
        this.formateDateToFrmtDate();
        if (!this.domain.dmType.dmTypePk) {
            if (!this.domain.dmType.dmTypeCode || this.domain.dmType.dmTypeCode.length < 2) {
                this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_DM_TYPE;
                angular.element("#parentWarningMess").modal("show")
                this.preventWarningMessageClickOk = function () {
                    setTimeout(function () {
                        $("#dmTypeCode").focus();
                    }, 300);
                }
                return;
            }
            else if (!this.validateDispositionForce()) {
                return;
            }
            dmTypeReq = this.domain.dmType;
            dmTypeReq.dmTypePk = this.domain.dmType.dmTypePk ? this.domain.dmType.dmTypePk : 0;
        }
        else {
            dmTypeReq.dmTypePk = this.domain.dmType.dmTypePk ? this.domain.dmType.dmTypePk : 0;
            dmTypeReq.businessUnit = this.domain.dmType.businessUnit;
        }
        let params = this.domain.dmType;
        if (params.dmTypePk === 0) {
            this.newDMType = true;
        } else {
            this.newDMType = false;
        }
        this.dataService.saveOrUpdateDmType(params).then(data => {
            if (data.data.message == "DUPLICATE_DMTYPE_CODE") {
                this.warningMessage = this.vari[0].DUPLICATE_DMTYPE_CODE;


                angular.element("#parentWarningMess").modal("show")
                this.preventWarningMessageClickOk = null
            }
            else if (data.data.message == "DUPLICATE_DMTYPE_CODE_IN_HIST") {
                this.warningYesNoMessage = this.vari[0].DUPLICATE_DMTYPE_CODE_IN_HIST;
                angular.element("#warningMessYesNo").modal("show")
                // this.typeHist = data.data.dmTypeHist;
                // this.domain.dmType.typeRev = this.typeHist.typeRev;
                this.clickWarningYes = this.setHistoryToData;
                this.clickWarningNo = this.saveData;
            }
            else if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element("#parentWarningMess").modal("show")
                this.preventWarningMessageClickOk = null
            }
            else {
                if (data.data.dmType) {
                    this.useHistory = false
                    this.domain.dmType = data.data.dmType;
                    // this.domain.dmType.isCommentRevised = "F";
                    // this.domain.dmType.isAttachmentModified = "F";
                    // this.domain.dmType.commentText ="";
                    this.domain.originalDMType = angular.copy(this.domain.dmType);
                    if (!this.newDMType) {
                        this.domain.dmTypeListGridData[this.domain.currentRecordIndex] = data.data.dmType;
                    } else {
                        this.domain.dmTypeListGridData.push(data.data.dmType);
                        this.domain.currentRecordIndex = this.domain.dmTypeListGridData.length - 1;
                    }
                    this.domain.createNewDisable = false;
                    this.domain.deleteDisable = false;
                    this.domain.saveDataDisable = true;
                }
            }
        })
    }

    cancelData() {
        this.domain.resetDMType();
        this.domain.dmType = this.domain.tempDmType;
        this.ncscope.$broadcast('CANCEL_DATA');
    }

    createNewDMType() {
        this.domain.setDefaults(this.userData);
        this.domain.tempDmType = this.domain.dmType;
        this.dataModified();
        this.$state.go('app.dmtype.dmtypeactivation', { "focus": "dmTypeCode" }, { "reload": 'app.dmtype.dmtypeactivation' });
    }

    deleteRecord() {
        if (this.domain.dmType && this.domain.dmType.dmTypePk > 0) {
            this.warningYesNoMessage = this.vari[0].DELETE_RECORD
            angular.element("#warningMessYesNo").modal("show");
            this.clickWarningYes = this.deleteDMType
            this.clickWarningNo = null
        }
    }

    deleteDMType() {
        // this.ncscope.$broadcast('DELETE_NC_TYPE');
        let params =angular.copy(this.domain.dmType);
        this.dataService.deleteDmType(params).then(data => {
            if (!data.data.success) {
                if (data.data.message == "NC_TYPE_NOT_FOUND") {

                    this.warningMessage = this.vari[0][data.data.message]
                }
                else if (data.data.message.includes("NC_TYPE:")) {
                    this.warningMessage = this.vari[0].NC_TYPE_IS_CHILD_DOC_TYPE
                    this.warningMessage = this.warningMessage.replace("%1%", data.data.message);
                    this.warningMessage = this.warningMessage.replace("NC_TYPE:", "");
                }
                else {
                    this.warningMessage = data.data.message;
                }
                angular.element("#parentWarningMess").modal("show");
                this.preventWarningMessageClickOk = null
            }
            else {
                if (this.domain.dmTypeListGridData && this.domain.dmTypeListGridData.length > 0) {
                    let rowIndex = this.domain.dmTypeListGridData.indexOf(this.domain.dmType);
                    if (rowIndex > -1) {
                        this.domain.dmTypeListGridData.splice(rowIndex, 1);
                    }
                    this.domain.dmType = null;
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
        this.domain.dmType = record;
        this.domain.dmTypeOriginal = angular.copy(this.domain.dmType);
        this.domain.originalDMType = angular.copy(this.domain.dmType);
        this.ncscope.$broadcast('RECORD_CHANGED');
    }

    allowPrev() {
        return (this.domain.dmTypeListGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0) ? true : false;
    }

    allowNext() {
        return (this.domain.dmTypeListGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < (this.domain.dmTypeListGridData.length - 1)) ? true : false;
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
        this.useHistory = true;
        // this.saveData();
        let params = {
            businessUnit: this.domain.dmType.businessUnit,
            dmType: this.domain.dmType.dmTypeCode,
            getDmTypeFromHist:true
        }
        this.dataService.getDmTypeHistoryList(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.message
                angular.element("#warningMess").modal("show");
            } else {
                this.domain.dmType = data.data.dmTypeHistList ? data.data.dmTypeHistList[0] : [];
                this.domain.dmType.revision = this.domain.dmType.revision+1;
                delete this.domain.dmType.dmTypeHistPk;
                this.domain.createNewDisable = false;
                this.domain.deleteDisable = false;
                this.domain.saveDataDisable = true;
            }
        });
    }

    isDMTypeModuleViewOnly() {
        if (this.domain.dmType.dmTypePk != 0 && this.domain.saveDataDisable == true) {
            if (this.domain.accessType != "E" || this.domain.dmType.businessUnit != this.userData.businessUnit) {
                this.domain.screenIsViewOnly = true;
                this.domain.createNewDisable = true;
                this.domain.deleteDisable = true;
                this.domain.saveDataDisable = true;
                return true;
            }
            else {
                this.domain.createNewDisable = false;
                this.domain.deleteDisable = false;
                this.domain.saveDataDisable = true;
                this.domain.screenIsViewOnly = false;
                return false;
            }
        }
        else {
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
        }
        else {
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

    formateDateToFrmtDate(){
        this.domain.dmType.revisionDate = this.domain.dmType.revisionDate ? this.dateToFrmtDate( this.domain.dmType.revisionDate ) : null;
    }

    formatDate(){
        this.domain.dmType.revisionDate = this.domain.dmType.revisionDate ? this.frmtDateToDate( this.domain.dmType.revisionDate ) : null;
    }

    validateDispositionForce() {
        if (this.domain.dmType.reqReviewScheduled == "T") {
            if (this.domain.dmType.dmTypeCode === '' || this.domain.dmType.dmTypeCode === null ||this.domain.dmType.dmTypeCode === undefined ) {
                this.warningMessage = this.vari[0].PLEASE_ENTER_TYPE_CODE;
                angular.element("#parentWarningMess").modal("show")
                this.preventWarningMessageClickOk = function () {
                    setTimeout(function () {
                        $("#dmTypeCode").focus();
                    }, 300);
                }
                return false;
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
        } else {
            return true;
        }
    }
}

export default DMTypeController;