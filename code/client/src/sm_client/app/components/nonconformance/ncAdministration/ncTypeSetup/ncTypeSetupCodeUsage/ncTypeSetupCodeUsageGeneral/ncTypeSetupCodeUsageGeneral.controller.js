// LINT_TAG A05169020DCCBA4EC6F7F75D6ADFB0805A39E7F686FF1E37019E789F697A1335
'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../../ncTypeSetup.controller';
import { openStandardDispositionFindForm } from '../../../../../common/standardDispositionFindForm/standardDispositionFindForm.controller';
import { openDispositionCodeFindForm, showModalOfDispositionCodeFindForm } from '../../../../../common/dispositionCodeFindForm/dispositionCodeFindForm.controller';

class ncTypeSetupCodeUsageGeneralController extends ncTypeSetupController {
    constructor(ncTypeSetupCodeUsageGeneralService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout) {
        super('ncTypeSetupCodeUsageGeneral', dataService, nctypesetupdomain, ncTypeSetupCodeUsageGeneralService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupCodeUsageGeneralService = ncTypeSetupCodeUsageGeneralService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        this.discrepancyDescFindFormActive = false;
        this.dispositionDescFindFormActive = false;
        this.oldDiscrepancyDesc = this.domain.ncType.discrepancyDesc;
        this.oldDispositionDesc = this.domain.ncType.dispositionDesc;
        this.isChangeValid = false;

        this.preventDispUseIfReworkArray = [ "N", "M", "P" ];
        this.manageScreenAccess();

        let self = this;

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.manageScreenAccess();
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.manageScreenAccess();
        } );

        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            self.manageScreenAccess();
        } );
    }

    manageScreenAccess() {
        this.screenIsViewOnly = false;
        if (this.isNcTypeModuleViewOnly()) {
            this.screenIsViewOnly = true;
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( this.domain.saveDataDisable == false && this.checkGoingIsTotallyNewState()) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#codeUsageWarningMess' ).modal( 'show' );
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }

    openDiscrepancyDescFindForm() {
        this.discrepancyDescFindFormActive = true;
        this.openStandardDispositionFindForm();
    }

    openDispositionDescFindForm() {
        this.dispositionFindFormActive = true;
        this.openStandardDispositionFindForm();
    }

    openStandardDispositionFindForm() {
        angular.element('#dispositionDataQuery').modal('show');
        openStandardDispositionFindForm(this, false);
    }

    standardDispositionFindFormGridClickOK(data) {
        if (this.discrepancyDescFindFormActive) {
            this.domain.ncType.discrepancyDesc = data[0].shortDesc;
            this.oldDiscrepancyDesc = data[0] = data[0].shortDesc;
            this.dataModified();
            this.discrepancyDescFindFormActive = false;
        }

        if (this.dispositionFindFormActive) {
            this.domain.ncType.dispositionDesc = data[0].shortDesc;
            this.oldDispositionDesc = data[0] = data[0].shortDesc;
            this.dataModified();
            this.dispositionFindFormActive = false;
        }
        angular.element('#dispositionDataQuery').modal('hide');
    }

    validateDiscrepancyDescOnBlur() {
        if (this.domain.ncType.discrepancyDesc != this.oldDiscrepancyDesc) {
            let discrepancyDesc = this.domain.ncType.discrepancyDesc;
            this.validateStandardDisposition(discrepancyDesc);
            if (this.isChangeValid) {
                this.oldDiscrepancyDesc = this.domain.ncType.discrepancyDesc;
                this.isChangeValid = false;
            } else {
                this.domain.ncType.discrepancyDesc = this.oldDiscrepancyDesc;
            }
        }
    }

    validateDispositionDescOnBlur() {
        if (this.domain.ncType.dispositionDesc != this.oldDispositionDesc) {
            let dispositionDesc = this.domain.ncType.dispositionDesc;
            this.validateStandardDisposition(dispositionDesc);
            if (this.isChangeValid) {
                this.oldDispositionDesc = this.domain.ncType.dispositionDesc;
                this.isChangeValid = false;
            } else {
                this.domain.ncType.dispositionDesc = this.oldDispositionDesc;
            }
        }
    }

    validateStandardDisposition(standDisp) {
        $log.info( "validating standard disposition = " + standDisp );
        let params = {
            "rStatus":      "A",
            "businessUnit": this.userData.businessUnit,
            "shortDesc":    standDisp
        };

        this.ncTypeSetupCodeUsageGeneralService.getStandardDispositionList(params).then(data => {
            if (data.message) {
                this.warningMessage = data.message;
                angular.element('#codeUsageWarningMess').modal('show');
            } else {
                let dispositionRecordList = data.dispositionRecordList;
                if (dispositionRecordList.length == 0) {
                    this.warningMessage = this.vari[0].INVALID_STANDARD_DISPOSITION_DESCRIPTION;
                    angular.element('#codeUsageWarningMess').modal('show');
                } else {
                    this.isChangeValid = true;
                }
            }
        });
    }

    openDispositionCodeFindForm() {
        showModalOfDispositionCodeFindForm();
        openDispositionCodeFindForm(this, false);
    }

    dispositionCodeFindFormGridClickOK(dispositionCodeRowData) {
        if (dispositionCodeRowData) {
            this.domain.ncType.dfltDispMngDispCode = dispositionCodeRowData.disCode;
            this.dataModified();
        }
    }
}

export default ncTypeSetupCodeUsageGeneralController;