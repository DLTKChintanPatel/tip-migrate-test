// LINT_TAG 97CA70AFAA3D405AC7F1FF1557D981DA928C265AAFAFCEBED847A5FAAC6A3276
'use strict';
import AssetTransactionController from '../assetTransaction.controller';
import { openCustomerFindForm } from '../../../common/customerFindForm/customerFindForm.controller';

class AssetTransactionFormViewController extends AssetTransactionController {
    constructor(assetTransactionFormViewService, dataService, $state, assettransactiondomain, $stateParams, $q, $scope, $location, $timeout, assettransactionservice) {
        super(assetTransactionFormViewService, dataService, $state, assettransactiondomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.assetTransactionFormViewService = assetTransactionFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.assetTransactionService = assettransactionservice;
        this.domain = assettransactiondomain;
        this.warningMessOkClickAction = null;
        this.isScreenReadOnly = this.userData.gtData.gtPwadmin.allowEditViewTransaction == "F" ||
                            this.userData.gtData.gtAccessMap.GTfrmViewToolGTTransactions233.accessType == "V";

        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
            this.updateDateFormatsToJSFormat(this);
        }

        if (this.domain.recordEdited) {
            this.record = {
                "businessUnit": this.userData.businessUnit,
            };
        }

        if (this.userData.restrictCustomer) {
            this.record.customerName = this.userData.restrictCustomer;
        }
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.workCenterMRUValues = this.dataService.getMRUList("workCenterMRU");
        this.customerNumberMRUValues = this.dataService.getMRUList("customerNumberMRU");
        let self = this;
        this.loadMemoTexts(this);

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
            self.updateFields(self);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if (self.record.toolNum && self.record.toolNum != "") {
                self.updateDateToFrmtDate(self);
                let params = {
                    "gtTransRecordDTO":   self.record,
                    "inCommentsUpdated":  self.inCommentsUpdated,
                    "outCommentsUpdated": self.outCommentsUpdated,
                    "inComments":         self.inComments,
                    "outComments":        self.outComments,
                    "businessUnit":       self.userData.businessUnit
                };
                self.saveData(params);
            } else {
                self.warningMessage = self.vari[0].PLEASE_ENTER_TOOL_NUM_BEFORE_CONTI; //ENTER_CATEGORY_CODE;
                self.warningMessOkClickAction = () => {
                    setTimeout(() => {
                        $('#toolNum').focus();
                    }, 500);
                };
                angular.element('#warningMessAssetTransactionFormView').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
            self.updateFields(self);
        });
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
            self.record = {
                "businessUnit": self.userData.businessUnit,
            };
            self.clearComments();
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
            self.updateFields(self);
        } );

        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessAssetTransactionFormView').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }

    warningMessOkClick() {
        let action = this.warningMessOkClickAction;
        this.warningMessOkClickAction = null;
        if (action) {
            action();
        }
    }

    updateDateFormatsToJSFormat(selfRef) {
        selfRef.record.outDate = this.frmtDateToDate(selfRef.record.outDate);
        selfRef.record.inDate = this.frmtDateToDate(selfRef.record.inDate);
        selfRef.record.contractAuthDate = selfRef.frmtDateToDate(selfRef.record.contractAuthDate);
        selfRef.record.contractDate = selfRef.frmtDateToDate(selfRef.record.contractDate);
        selfRef.record.dueDate = selfRef.frmtDateToDate(selfRef.record.dueDate);
    }

    openCustomerFind() {
        if (!this.domain.screenIsViewOnly) {
            angular.element('#customerQuery').modal('show');
            openCustomerFindForm(this);
        }
    }

    customerFindFormGridClickOK(rows) {
        angular.element('#customerQuery').modal('hide');
        if (rows.length > 0) {
            this.record.customerName = rows[0].customer;
            this.domain.recordIsEdited();
        }
    }

    getEditorConfigForOutComments() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 200;

        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.outComments',
            "readOnly": 'true',
            "disabled": 'false'
        };
        editorConfig.onInitialized = (e) => {
            self.resultEditor = e.component;
        };
        return editorConfig;
    }

    getEditorConfigForInComments() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 200;

        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.inComments',
            "readOnly": 'true',
            "disabled": 'false'
        };
        editorConfig.onInitialized = (e) => {
            self.resultEditor = e.component;
        };
        return editorConfig;
    }

    getEditorConfigForUpdateComments() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 200;

        editorConfig.readOnly = 'false';
        editorConfig.bindingOptions = {
            "value":    'vm.updateComments',
            "readOnly": 'false',
            "disabled": 'false'
        };
        editorConfig.onInitialized = (e) => {
            self.resultEditor = e.component;
        };
        return editorConfig;
    }

    updateCheckInOutMemo(fromInComment) {
        this.updateCommentsHeader = fromInComment ? this.vari[0].ADDITIONAL_CHECK_IN_COMMENTS :
            this.vari[0].ADDITIONAL_CHECK_OUT_COMMENTS;
        this.fromInComments = fromInComment;
        self.updateComments = '';
        angular.element('#updateCommentsModal').modal('show');
    }

    updateCommentsModalOkClicked() {
        if (this.updateComments && this.updateComments != '') {
            if (this.fromInComments) {
                this.inCommentsUpdated = true;
                this.inComments += this.updateComments;
            } else {
                this.outCommentsUpdated = true;
                this.outComments += this.updateComments;
            }
            this.domain.recordEdited = true;
        }
    }

    loadMemoTexts(self) {
        this.inCommentsUpdated = false;
        this.outCommentsUpdated = false;
        self.clearComments(self);

        if (self.record.inMtsn && self.record.inMtsn > 0) {
            self.getMemoInOutTexts(self, self.record.inMtsn, true);
        }
        if (self.record.outMtsn && self.record.outMtsn > 0) {
            self.getMemoInOutTexts(self, self.record.outMtsn, false);
        }
    }

    getMemoInOutTexts(self, mtsn, isFRomIn) {
        let memoTextDto = {
            "moduleType":   "GT",
            "rStatus":      "A",
            "mtsn":         mtsn,
            "businessUnit": self.userData.businessUnit
        };
        self.dataService.getMemoText(memoTextDto).then(data => {
            if (data.data.message) {
                self.warningMessage = data.data.message;
                angular.element('#warningMessAssetTransactionFormView').modal('show');
            }

            if (isFRomIn) {
                self.inComments = data.data.memoHtml ? data.data.memoHtml : '';
            } else {
                self.outComments = data.data.memoHtml ? data.data.memoHtml : '';
            }
        });
    }

    updateFields(self) {
        self.updateDateFormatsToJSFormat(self);
        self.loadMemoTexts(self);
    }

    clearComments(self) {
        self.inComments = '';
        self.outComments = '';
        self.updateComments = '';
    }

    updateDateToFrmtDate(selfRef) {
        selfRef.record.outDate = selfRef.dateToFrmtDate(selfRef.record.outDate);
        selfRef.record.inDate = selfRef.dateToFrmtDate(selfRef.record.inDate);
        selfRef.record.contractAuthDate = selfRef.dateToFrmtDate(selfRef.record.contractAuthDate);
        selfRef.record.contractDate = selfRef.dateToFrmtDate(selfRef.record.contractDate);
        selfRef.record.dueDate = selfRef.dateToFrmtDate(selfRef.record.dueDate);
    }
}

export default AssetTransactionFormViewController;
