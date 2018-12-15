// LINT_TAG E86461E0ABA6BD4E514A25538A735809C9BA4C9811C52E939A68FA500074F11C
'use strict';
import $log from 'hlog';
import dmVoidDocumentController from '../dmVoidDocument.controller';
import GridController from '../../../grid/grid.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openDMCategoryFindForm } from '../../../common/dmCategoryFindForm/dmCategoryFindForm.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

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
        this.queryData = null;
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        if(this.domain.selectedVoidDocument){
            this.resultObject = this.domain.selectedVoidDocument;
            this.copySelectedVoidDocument = this.domain.selectedVoidDocument;
            this.nextEscDate = this.frmtDateToDate( this.resultObject.nextEscDate , true);
            this.lastEscLoginid = this.resultObject.lastEscLoginid;
        }
        var self = this;
        $scope.$on('NONCONFORM_CHANGED', function (event, arg) {
            self.resultObject = self.domain.selectedVoidDocument;
            self.nextEscDate = self.frmtDateToDate( self.resultObject.nextEscDate, true );
            self.lastEscLoginid = self.resultObject.lastEscLoginid;
            self.domain.voiddocumentDataEdited = false;
        });

        $scope.$on('SAVE_ESCALATION_DATA', function (event, arg) {
            self.saveVoidDocumentResultData();
            self.domain.disabledNavigationBar = false;
        });

        $scope.$on('CANCEL_ESCALATION_UPDATE', function (event, arg) {
            self.resultObject = self.copySelectedVoidDocument;
            self.nextEscDate = self.frmtDateToDate( self.resultObject.nextEscDate, true );
            self.lastEscLoginid = self.resultObject.lastEscLoginid;
            self.domain.voiddocumentDataEdited = false;
            self.domain.disabledNavigationBar = false;
        });


        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.domain.voiddocumentDataEdited) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#dmVoidDocumentWarningModal').modal('show');
            }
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

    voiddocumentUpdated(){
        this.domain.voiddocumentDataEdited = true;
        this.domain.disabledNavigationBar = true;
    }

    saveVoidDocumentResultData() {
        let deffered = $.Deferred();
        this.validateVoidDocumentId(deffered)
        deffered.then(() => {
            this.domain.selectedVoidDocument.whoModified = this.userData.loginId;
            this.domain.selectedVoidDocument.dateModified = this.getCurrentDate();
            this.domain.selectedVoidDocument.lastEscLoginid = this.lastEscLoginid;
            this.domain.selectedVoidDocument.nextEscDate =  this.dateToFrmtDate(this.nextEscDate);
            let params = {
                nonconform:  this.domain.selectedVoidDocument,
                ncType: this.domain.queriedData.ncType ? this.domain.queriedData.ncType: null,
                ncnumber: this.domain.queriedData.ncnumber ? this.domain.queriedData.ncnumber: null,
                nextEscDate: this.nextEscDate ? this.dateToFrmtDate(this.nextEscDate) : null,
                businessUnit: this.userData.businessUnit,
                selectedNcStatus: this.domain.queriedData.selectedStatus
            }
            this.dataService.saveVoidDocumentData(params)
                .then(data => {
                    $log.info('saveDMVoidDocumentData: ', data);
                    if (data.data.message) {
                        if( data.data.message= "INVALID_LOGINID"){
                            this.warningMessage = this.vari[0].INVALID_LOGINID;
                            angular.element('#dmVoidDocumentWarningModal').modal('show');
                        }else{
                            this.warningMessage = data.data.message;
                            angular.element('#dmVoidDocumentWarningModal').modal('show');
                        } 
                    }
                    else {
                        this.domain.VoidDocumentList = data.data.ncList;
                        this.domain.voiddocumentDataEdited = false;
                        this.domain.disabledNavigationBar = false;
                    }
                });
        })
    }

    confirmVoid() {
        if (this.copySelectedVoidDocument) {
            this.warningMessage = this.vari[0].CONFIRM_VOID_NC;
            angular.element('#warningVoidYesNo').modal('show');
        }
    }

    clickWarningYes() {
        angular.element('#warningVoidYesNo').modal('hide');
        //TODO 
        angular.element('#voidCommentModal').modal('show');
    }

    clickWarningNo() {
        angular.element('#warningVoidYesNo').modal('hide');
    }

    voidCommentCancel() {
        angular.element('#voidCommentModal').modal('hide');
        this.queryData = "";
        this.doVoid();
    }

    voidCommentOK() {
        angular.element('#voidCommentModal').modal('hide');
        this.doVoid()
    }

    doVoid() {
        $log.info("doVoid", this.queryData);
        let params = angular.copy(this.copySelectedVoidDocument);
        params.dmStatus = "VD";
        var self = this;
        this.dataService.updateDmVoidDocument(params).then( data=>{
            $log.info("updateDmVoidDocument - doVoid", data);
            if ( data.message ) {
                self.warningMessage = self.getVariMessage(data.message);
                angular.element('#warningMessNcVoidForm').modal('show');
            } else {
                if ( data.success ) {
                    // self.removeCurrentRecord();
                    // if (self.domain.currentVoidIndex > -1) {
                    //     this.navigateToPage("ncvoidlist", null, true);
                    // } else {
                    //     this.navigateToPage("ncvoidquery", null, true);
                    // }
                    this.$state.go('app.dmvoiddocument.dmvoiddocumentquery');
                }
            }
        });
    }
    //Find Form Start
    openLoginIdFindForm() {

        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this, false);
    }

    loginIdFindFormGridClickOK(data) {
        angular.element('#loginIdQuery').modal('hide');
            this.lastEscLoginid = data[0].loginId;
    }
    //Find Form End

    validateVoidDocumentId(deffered) {
        if(this.domain.voiddocumentDataEdited && this.lastEscLoginid) {
            let params = {
                "loginId":      this.lastEscLoginid,
                "businessUnit": this.userData.businessUnit
            }
            this.dmVoidDocumentFormViewService.validateAssignToDataForNc( params ).then( data =>{
                if ( data.message ) {
                    if ( data.message.includes( "INVALID" ) ) {
                        this.warningMessage = this.vari[0].ENTER_VALID_LOGINID;
                        angular.element( '#dmVoidDocumentWarningModal' ).modal( 'show' );
                        deffered.reject();
                    }
                } else {
                    deffered.resolve();
                }
            } );
        } else {
            deffered.resolve();
        }
    }

    drilldownVoidDocumentId () {
        this.viewInfoDrilldown( this.lastEscLoginid, this.vari[0].LAST_ESC_ID, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }

}

export default dmVoidDocumentFormViewController;