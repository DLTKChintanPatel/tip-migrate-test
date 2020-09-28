// LINT_TAG B2BAA4EF71C581264492BB4FA41318302F24005D881A2530C5B482F5B3E075F8
'use strict';
import $log from 'hlog';
import dmVoidDocumentController from '../dmVoidDocument.controller';

class dmVoidDocumentFormViewController extends dmVoidDocumentController {
    constructor(dmVoidDocumentFormViewService, dataService, $state, dmvoiddocumentdomain, $stateParams, $q, $scope, $compile, $timeout) {
        super('dmVoidDocumentFormView', dataService, dmvoiddocumentdomain, dmVoidDocumentFormViewService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.domain = dmvoiddocumentdomain;
        this.dmVoidDocumentFormViewService = dmVoidDocumentFormViewService;
        this.userData = this.dataService.getUser().getUserData();
        this.domain.voiddocumentDataEdited = false;
        this.domain.disabledNavigationBar = false;
        this.commentText = null;
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        this.readOnly = true;
        if(this.domain.selectedVoidDocument){
            this.resultObject = this.domain.selectedVoidDocument;
            this.readOnly = false;
        }
        this.readOnly |= this.domain.viewOnly;
        var self = this;
        $scope.$on('DM_VOID_DOCUMENT_RECORD_CHANGED', function (event, arg) {
            self.resultObject = self.domain.selectedVoidDocument;
        });

        $scope.$on('tip:logout', () => {
            $log.info("dmVoidDocumentFormView tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
    }

    confirmVoid() {
        if (this.voidAllowed()) {
            this.warningMessage = this.vari[0].WARNING_VOID_DOCUMENT;
            angular.element('#warningVoidYesNo').modal('show');
        }
    }

    voidAllowed() {
        let type = {};
        this.domain.dmTypeCodeList.forEach(row => {
            if(this.resultObject.dmTypeCode == row.dmTypeCode) {
                type = row;
            }
        });
        let isValid = true;
        if (this.resultObject.dmStatus == 'WE' && type.alwVdFromWe != 'T') {
            isValid = false;
        } else if (this.resultObject.dmStatus == 'WA' && type.alwVdFromApp != 'T') {
            isValid = false;
        } else if (this.resultObject.dmStatus == 'WR' && type.alwVdFromWrel != 'T') {
            isValid = false;
        } else if (this.resultObject.dmStatus == 'REL' && type.alwVdFromRel != 'T') {
            isValid = false;
        }
        if(!isValid) {
            this.warningMessage = this.getVariMessage('THIS_DM_TYPE_DOES_NOT_ALLOW_YOU_TO_VOID_A_DM_WHEN_THE_STATUS');
            this.warningMessage = this.warningMessage.replace('%1%', this.resultObject.dmStatus);
            angular.element('#dmVoidDocumentWarningModal').modal('show');
        }
        return isValid;
    }

    clickWarningYes() {
        angular.element('#warningVoidYesNo').modal('hide');
        this.getVoidAttachmentSetting();
        angular.element('#voidCommentModal').modal('show');
    }

    getVoidAttachmentSetting() {
        this.commentsAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "DM",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.commentsAttachSettings);
    }

    commentsAttachmentSaveEvent(grp) {
        this.attachmentGrp = grp;
    }

    clickWarningNo() {
        angular.element('#warningVoidYesNo').modal('hide');
    }

    voidCommentCancel() {
        angular.element('#voidCommentModal').modal('hide');
        this.commentText = null;
        this.doVoid();
    }

    voidCommentOK() {
        angular.element('#voidCommentModal').modal('hide');
        if (this.commentText == "") {
            this.commentText = null;
        }
        this.doVoid();
    }

    doVoid() {
        let params = {
            "dmDocument": {
                ...this.resultObject
            },
            "businessUnit":  this.userData.businessUnit,
            "commentText":   this.commentText,
            "attachmentGrp": this.attachmentGrp
        };
        this.dataService.voidDocument(params).then(result => {
            let data = result.data;
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                this.warningMessage = this.warningMessage.replace('%1%', this.resultObject.dmStatus);
                angular.element('#dmVoidDocumentWarningModal').modal('show');
            } else {
                this.domain.VoidDocumentList = this.domain.VoidDocumentList.filter(row => ((row.dmsn != params.dmDocument.dmsn) || (row.businessUnit != params.dmDocument.businessUnit)));
                this.domain.currentGridDataResults = this.domain.currentGridDataResults.filter(row => ((row.dmsn != params.dmDocument.dmsn) || (row.businessUnit != params.dmDocument.businessUnit)));
                this.domain.selectedVoidDocumentIndex = 0;
                this.domain.selectedVoidDocument = this.domain.currentGridDataResults[0] ? this.domain.currentGridDataResults[0] : {};
                this.resultObject = this.domain.selectedVoidDocument;
                this.commentText = '';
                if (this.domain.VoidDocumentList.length == 0) {
                    this.readOnly = false;
                }
            }
        });
    }

    lookupAuthor() {
        this.viewInfoDrilldown(this.resultObject.docAuthor, this.vari[0].AUTHOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    lookupOwner() {
        this.viewInfoDrilldown(this.resultObject.owner, this.vari[0].OWNER, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

}

export default dmVoidDocumentFormViewController;