// LINT_TAG 7CC8FFDFA177548E5747725C730A7FDD7BC19C1EA9260E905E88AB4BDD31A2B9
'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../../ncTypeSetup.controller';

class ncTypeSetupCodeUsageForceController extends ncTypeSetupController {
    constructor(ncTypeSetupCodeUsageForceService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout) {
        super('ncTypeSetupCodeUsageForce', dataService, nctypesetupdomain, ncTypeSetupCodeUsageForceService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupCodeUsageForceService = ncTypeSetupCodeUsageForceService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.causeCodeList = [];
        this.dispositionCodeList = [];
        this.processCodeList = [];
        this.loadCauseCodeByNcType("T");
        this.loadDispositionCodeByNcType("T");
        this.loadProcessCodeList("T");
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

    loadCauseCodeByNcType( useRelation ) {
        if ( this.domain.ncType && this.domain.ncType.typeCode ) {
            let req = {
                "typeCode":     this.domain.ncType.typeCode,
                "loginid":      this.userData.loginId,
                "useRelation":  useRelation,
                "businessUnit": this.userData.businessUnit
            };
            this.ncTypeSetupCodeUsageForceService.getCauseCodesFromNcType( req )
                .then( data =>{
                    if ( data.message ) {
                        this.warningMessage = data.message;
                        angular.element( '#warningMessNcDiscrep' ).modal( 'show' );
                    } else {
                        this.causeCodeList = data.causeRecordList;
                        if ( this.causeCodeList.length == 0 && useRelation === 'T') {
                            this.loadCauseCodeByNcType("F");
                        } else {
                            for (let i = 0; i < this.causeCodeList.length; i++) {
                                this.causeCodeList[i].causeLongDesc = this.causeCodeList[i].causeCode + " - " + this.causeCodeList[i].causeLongDesc;
                            }
                            this.causeCodeList.push({ "causeCode": "", "causeLongDesc": "" });
                        }
                    }
                } );
        }
    }

    loadDispositionCodeByNcType ( useRelation ) {
        if ( this.domain.ncType && this.domain.ncType.typeCode ) {
            let req = {
                "typeCode":     this.domain.ncType.typeCode,
                "loginid":      this.userData.loginId,
                "useRelation":  useRelation,
                "businessUnit": this.userData.businessUnit
            };
            this.ncTypeSetupCodeUsageForceService.findDispositionCodeList( req )
                .then( data =>{
                    if ( data.message ) {
                        this.warningMessage = data.message;
                        angular.element( '#warningMessNcDiscrep' ).modal( 'show' );
                    } else {
                        this.dispositionCodeList = data.dispositionCodeList;
                        if ( this.dispositionCodeList.length == 0 && useRelation === 'T') {
                            this.loadDispositionCodeByNcType("F");
                        } else {
                            for (let i = 0; i < this.dispositionCodeList.length; i++) {
                                this.dispositionCodeList[i].disLongDesc = this.dispositionCodeList[i].disCode + " - " + this.dispositionCodeList[i].disLongDesc;
                            }
                            this.dispositionCodeList.push({ "disCode": "", "disLongDesc": "" });
                        }
                    }
                } );
        }
    }

    loadProcessCodeList ( ) {
        if ( this.domain.ncType && this.domain.ncType.typeCode ) {
            let req = {
                "businessUnit": this.userData.businessUnit
            };
            this.ncTypeSetupCodeUsageForceService.findProcessCodeList( req )
                .then( data =>{
                    if ( data.message ) {
                        this.warningMessage = data.message;
                        angular.element( '#warningMessNcDiscrep' ).modal( 'show' );
                    } else {
                        this.processCodeList = data.processCodeList;
                        for (let i = 0; i < this.processCodeList.length; i++) {
                            this.processCodeList[i].processDesc = this.processCodeList[i].processCode + " - " + this.processCodeList[i].processDesc;
                        }
                        this.processCodeList.push({ "processCode": "", "processDesc": "" });
                    }
                } );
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
                    angular.element( '#forceUsageWarningMess' ).modal( 'show' );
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

export default ncTypeSetupCodeUsageForceController;