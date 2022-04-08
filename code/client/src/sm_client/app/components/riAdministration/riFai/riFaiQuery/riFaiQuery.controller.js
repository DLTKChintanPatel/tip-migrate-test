// LINT_TAG 69AEBDE553C275861EC97A1C9A61823ED8F7BDED88363C25F86B9D45044A9BC4
'use strict';
import $log from 'hlog';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openSupplierFindForm } from '../../../common/supplierFindForm/supplierFindForm.controller';
import { openManufacturerFindForm } from '../../../common/manufacturerFindForm/manufacturerFindForm.controller';

import RiFaiController from '../riFai.controller';

class RiFaiQueryController extends RiFaiController {
    constructor ( riFaiQueryService, dataService, $state, rifaidomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super( 'riFaiQuery', dataService, rifaidomain, riFaiQueryService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService );
        this.$stateParams = $stateParams;
        $log.info( "FaiQuery Constructor" );

        if ( this.userData.menuAccessMap.RIfrmRiFirstArticle70.accessType == 'E') {
            this.domain.userCanEdit = true;
        } else {
            this.domain.userCanEdit = false;
        }
        this.domain.userViewOnly = !this.userCanEdit;
        this.domain.recAreActive = false;
        this.siteCodeList = [];

        if ( !this.domain.queryData ) {
            this.initQueryData();
        }
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
        this.activate();

        var self = this;
        let param1 = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.service.getRiSetup(param1).then( data => {
            $log.info( "getRiSetup: ", data );
            if ( data.message ) {
                if ( self.vari[0][data.message] ) {
                    self.warningMessage = self.vari[0][data.message];
                } else {
                    self.warningMessage = data.message;
                }
                angular.element( '#warningMess' ).modal( 'show' );
            } else {
                self.domain.riSetup = data.riSetup;
            }
        } );

        this.service.getSiPwAdmin(param1).then( data => {
            $log.info( "getSiPwAdmin: ", data );
            if ( data.message ) {
                if ( self.vari[0][data.message] ) {
                    self.warningMessage = self.vari[0][data.message];
                } else {
                    self.warningMessage = data.message;
                }
                angular.element( '#warningMess' ).modal( 'show' );
            } else {
                self.domain.riPwAdmin = data.riPwAdmin;
            }
        } );

        // this.service.getIpTypeList().then( data => {
        //     $log.info( "getIpTypeList: ", data );
        //     if ( data.message ) {
        //         if ( self.vari[0][data.message] ) {
        //             self.warningMessage = self.vari[0][data.message];
        //         } else {
        //             self.warningMessage = data.message;
        //         }
        //         angular.element( '#warningMess' ).modal( 'show' );
        //     } else {
        //         self.domain.ipTypes = data.types;
        //         self.domain.processTypesForFAI();
        //     }
        // } );

        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "riFaiQuery tip:logout", event );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );

        this.validateSupplierAndGetSiteCodes();
    }

    activate () {
    }

    runFaiQuery () {
        if (this.domain.queryData.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.domain.queryData.partNumber);
        }
        if (this.domain.queryData.vnumber) {
            this.dataService.addMRUEntry('supplierMRU', this.domain.queryData.vnumber);
        }
        // build params
        let params = {};
        params.businessUnit = this.userData.businessUnit;
        params.partNumber = this.domain.queryData.partNumber;
        params.partRevision = this.domain.queryData.partRevision;
        params.manufacturer = this.domain.queryData.manufacturer;
        params.vnumber = this.domain.queryData.vnumber;
        params.siteCode = this.domain.queryData.siteCode;
        params.firstDate = this.dateToFrmtDate( this.domain.queryData.firstDate );
        params.partType = this.domain.queryData.partType;
        params.faiType = this.domain.queryData.faiType;
        params.reviewedBy = this.domain.queryData.reviewedBy;
        params.reviewDate = this.dateToFrmtDate( this.domain.queryData.reviewDate );
        params.faiOrgCode = this.domain.queryData.faiOrgCode;
        params.poNumber = this.domain.queryData.poNumber;
        params.risn = this.domain.queryData.risn;
        params.faiComplete = this.domain.queryData.faiComplete === true ? 'T' : this.domain.queryData.faiComplete === false ? 'F' : null;
        params.completedBy = this.domain.queryData.completedBy;
        params.dateCompleted = this.dateToFrmtDate( this.domain.queryData.dateCompleted );
        params.hardCopy = this.domain.queryData.hardCopy === true ? 'T' : this.domain.queryData.hardCopy === false ? 'F' : null;

        // execute/store/goto list
        var self = this;
        this.service.queryRiFai( params ).then( data => {
            $log.info( "queryFai: ", data );
            if ( data.message ) {
                if ( self.vari[0][data.message] ) {
                    self.warningMessage = self.vari[0][data.message];
                } else {
                    self.warningMessage = data.message;
                }
                angular.element( '#warningMess' ).modal( 'show' );
            } else {
                self.domain.riFaiListData = data.riFaiList;
                if (this.domain.riFaiListData.length === 0) {
                    this.domain.currentRecord = null;
                    this.domain.setSelectedListRow(null);
                }
                self.$state.go( 'app.rifai.rifailist' );
            }
        } );
    }

    initQueryData () {
        this.domain.queryData = {
            "partTypeChoice": [ { "id": 'D', "name": this.vari[0].DETAIL }, { "id": 'A', "name": this.vari[0].ASSEMBLY } ],
            "faiTypeChoice":  [ { "id": 'P', "name": this.vari[0].PARTIAL }, { "id": 'F', "name": this.vari[0].FULL } ]
        };
    }

    clearFaiQuery () {
        $log.info( "clearFaiQuery" );
        this.initQueryData();
    }

    //Find Forms
    openPartFind () {
        openPartNumberFindForm ( this, true );
    }
    partNumberFindFormGridClickOK ( selectedRows ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        this.domain.queryData.partNumber = selectedRows[0].partNumber;
    }
    partNumberFindFormClickCancel () {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
    }

    openSupplierFindForm() {
        angular.element('#supplierQuery').modal('show');
        openSupplierFindForm(this);
    }

    supplierFindFormGridClickOK(selectedRow) {
        if (selectedRow != null) {
            this.domain.queryData.vnumber = selectedRow.supplierNumber;
        }
        angular.element('#supplierQuery').modal('hide');
    }

    validateSupplierAndGetSiteCodes() {
        if (this.domain.queryData && this.domain.queryData.vnumber) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.domain.queryData.vnumber
            };
            this.dataService.getSupplierName(params).then(data => {
                this.siteCodeList = data.data.siteCodeList ? data.data.siteCodeList : [];
                if (this.siteCodeList && this.domain.queryData.siteCode && this.siteCodeList.indexOf(this.domain.queryData.siteCode) < 0) {
                    this.domain.queryData.siteCode = "";
                }
                this.siteCodeList.sort();
            });
        }
    }

    queryManufacturer() {
        angular.element('#manufacturerQuery').modal('show');
        openManufacturerFindForm(this);
    }

    manufacturerFindFormGridClickOK(rows) {
        this.domain.queryData.manufacturer = this.singleValueFromArray(rows, 'manufacturer');
        angular.element( '#manufacturerQuery' ).modal( 'hide' );
    }

    manufacturerFindFormClickCancel() {
        angular.element( '#manufacturerQuery' ).modal( 'hide' );
    }

    singleValueFromArray(array, field) {
        return array && array.length > 0 && array[0][field] != undefined && array[0][field] != null ? array[0][field] : "";
    }
}

export default RiFaiQueryController;
