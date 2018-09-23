// LINT_TAG AA97729B71B58B1BCCD24A43EF5DB8BF67234CE4EE5C8E52E2A949C928C9A49B
'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../../ncTypeSetup.controller';

class ncTypeSetupCodeUsageForceController extends ncTypeSetupController {
    constructor(ncTypeSetupCodeUsageForceService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout){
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
    }

    loadCauseCodeByNcType( useRelation ) {
        if ( this.domain.ncType && this.domain.ncType.typeCode ) {
            let req = {
                "typeCode": this.domain.ncType.typeCode,
                "loginid": this.userData.loginId,
                "useRelation": useRelation,
                "businessUnit": this.userData.businessUnit
            };
            this.ncTypeSetupCodeUsageForceService.getCauseCodesFromNcType( req )
                .then( data =>{
                    if ( data.message ) {
                        this.warningMessage = data.message;
                        angular.element( '#warningMessNcDiscrep' ).modal( 'show' );
                    } else {
                        this.causeCodeList = data.causeRecordList;
                        if( this.causeCodeList.length == 0 && useRelation === 'T') {
                            this.loadCauseCodeByNcType("F");
                        } else {
                            this.causeCodeList.push({causeCode:"", causeLongDesc: ""});
                            for(let i=0; i<this.causeCodeList.length; i++) {
                                this.causeCodeList[i].causeLongDesc = this.causeCodeList[i].causeCode + " - " +this.causeCodeList[i].causeLongDesc;
                            }
                        }
                    }
                } );
        }
    }

    loadDispositionCodeByNcType ( useRelation ) {
        if ( this.domain.ncType && this.domain.ncType.typeCode ) {
            let req = {
                "typeCode": this.domain.ncType.typeCode,
                "loginid": this.userData.loginId,
                "useRelation": useRelation,
                "businessUnit": this.userData.businessUnit
            };
            this.ncTypeSetupCodeUsageForceService.findDispositionCodeList( req )
                .then( data =>{
                    if ( data.message ) {
                        this.warningMessage = data.message;
                        angular.element( '#warningMessNcDiscrep' ).modal( 'show' );
                    } else {
                        this.dispositionCodeList = data.dispositionCodeList;
                        if( this.dispositionCodeList.length == 0 && useRelation === 'T') {
                            this.loadDispositionCodeByNcType("F");
                        } else {
                            this.dispositionCodeList.push({disCode:"", disLongDesc: ""});
                            for(let i=0; i<this.dispositionCodeList.length; i++) {
                                this.dispositionCodeList[i].disLongDesc = this.dispositionCodeList[i].disCode + " - " +this.dispositionCodeList[i].disLongDesc;
                            }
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
                        this.processCodeList.push({processCoder:"", processDesc: ""});
                        for(let i=0; i<this.processCodeList.length; i++) {
                            this.processCodeList[i].processDesc = this.processCodeList[i].processCode + " - " +this.processCodeList[i].processDesc;
                        }
                    }
                } );
        }
    }
}

export default ncTypeSetupCodeUsageForceController;