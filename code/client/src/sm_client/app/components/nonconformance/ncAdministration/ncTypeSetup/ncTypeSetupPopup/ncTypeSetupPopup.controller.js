// LINT_TAG EB22FC438F18737F8D387E17083822E5823835B0990C9836BFE61DF4271B16EB
'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../ncTypeSetup.controller';

class ncTypeSetupPopupController extends ncTypeSetupController {
    constructor(ncTypeSetupPopupService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout) {
        super('ncTypeSetupPopup', dataService, nctypesetupdomain, ncTypeSetupPopupService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupPopupService = ncTypeSetupPopupService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.manageScreenAccess();
        this.popupListforWPD = [];
        this.getPopupListForWPD();
        this.getPopupListForWD();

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

    getPopupListForWPD() {
        let params = {
            "businessUnit": this.domain.ncType.businessUnit,
            "module":       "NC",
            "dllFormSn":    75
        };
        this.dataService.getPopupListData(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element( '#warningMessNcTypePopup' ).modal( 'show' );
            } else {
                this.popupListforWPD = data.data.gDllFormsList || [];
                this.popupListforWPD.sort((a, b) => (a.dllFormSn > b.dllFormSn) ? 1 : -1);
            }
        });
    }

    getPopupListForWD() {
        let params = {
            "businessUnit": this.domain.ncType.businessUnit,
            "module":       "NC",
            "dllFormSn":    67
        };
        this.dataService.getPopupListData(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element( '#warningMessNcTypePopup' ).modal( 'show' );
            } else {
                this.popupListforWD = data.data.gDllFormsList || [];
                this.popupListforWD.sort((a, b) => (a.dllFormSn > b.dllFormSn) ? 1 : -1);
                this.popupListforCLS = data.data.gDllFormsList || [];
                this.popupListforCLS.sort((a, b) => (a.dllFormSn > b.dllFormSn) ? 1 : -1);
            }
        });
    }

    popupModified() {
        if (this.domain.ncType && this.domain.ncType.typePrePopup == 0) {
            this.domain.ncType.frcCmpltPrePop = "F";
            this.domain.ncType.frcDsplyPrePop = "F";
        }
        if (this.domain.ncType && this.domain.ncType.typeDisPopup == 0) {
            this.domain.ncType.frcCmpltDisPop = "F";
            this.domain.ncType.frcDsplyDisPop = "F";
        }
        if (this.domain.ncType && this.domain.ncType.typeClsPopup == 0) {
            this.domain.ncType.frcCmpltClsPop = "F";
            this.domain.ncType.frcDsplyClsPop = "F";
        }
        this.dataModified();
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
                    angular.element( '#escWarningMess' ).modal( 'show' );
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
}

export default ncTypeSetupPopupController;