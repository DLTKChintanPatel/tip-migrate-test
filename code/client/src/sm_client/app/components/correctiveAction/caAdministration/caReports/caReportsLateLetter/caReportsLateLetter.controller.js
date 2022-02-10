// LINT_TAG 26D9628B122C07E9CEA4D3D96EA06D32E76F76100E9529DA1AE06D28CC8899E8
'use strict';
import $log from 'hlog';
import caReportsController from '../caReports.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openProgramFindForm } from '../../../../common/programFindForm/programFindForm.controller';
import { openFactoryFindForm } from '../../../../common/factoryFindForm/factoryFindForm.controller';
import { openProjectFindForm } from '../../../../common/projectFindForm/projectFindForm.controller';
import { openContractFindForm } from '../../../../common/contractFindForm/contractFindForm.controller';
import { openSupplierFindForm } from '../../../../common/supplierFindForm/supplierFindForm.controller';
import { openPersonApprovalGroupModal } from '../../../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { downloadFileFromServer } from '../../../../common/downloadFile/downloadFile.controller';

class caReportsLateLetterController extends caReportsController {
    constructor(caReportsLateLetterService, dataService, $state, careportsdomain, $stateParams, $q, $scope, $timeout) {
        super('caReportsLateLetter', dataService, careportsdomain, caReportsLateLetterService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = careportsdomain;
        this.caReportsLateLetterService = caReportsLateLetterService;
        this.record = {};
        this.siteCodes = [ '' ];
        this.setupReport();
        this.activate();
        this.updateSiteCode();
        this.partNumberMRUValues = this.dataService.getMRUList('partNumberMRU');
        this.supplierMRUValues = this.dataService.getMRUList('supplierMRU');
        this.contractMRUValues = this.dataService.getMRUList('contractMRU');
        this.assignedToMRUValues = this.dataService.getMRUList('assignedToMRU');
        this.projectMRUValues = this.dataService.getMRUList('projectMRU');
        this.programCodeMRUValues = this.dataService.getMRUList('programCodeMRU');

        $scope.$on('tip:logout', ( ) => {
            $log.info("caReportsLateLetterController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    activate() {
    }

    triggerReport() {
        this.updateMRUs();
        this.downloadReport();
    }

    downloadReport () {
        downloadFileFromServer('PUT', 'ca/lateLetter', this.prepParamsForReport());
    }

    // constructDownloadForm () {
    //     this.API_BASE_URL = this.dataService.API_BASE_URL;
    //     var url = this.API_BASE_URL + 'ca/lateLetter';
    //     var form = document.createElement( "form" );
    //     form.method = "POST";
    //     form.action = url;
    //     form.encoding = "application/x-www-form-urlencoded";

    //     this.addFieldsToDownloadForm( form );

    //     document.body.appendChild( form );

    //     return form;
    // }

    // addFieldsToDownloadForm ( form ) {
    //     let params = this.prepParamsForReport();

    //     Object.keys( params ).forEach( function ( key ) {
    //         var value = params[key];

    //         var hiddenField = document.createElement( "input" );
    //         hiddenField.setAttribute( "type", "hidden" );
    //         hiddenField.setAttribute( "name", key );
    //         hiddenField.setAttribute( "value", value );

    //         form.appendChild( hiddenField );
    //     } );
    // }

    updateMRUs () {
        if (this.record.caPn) {
            this.dataService.addMRUEntry('partNumberMRU', this.record.caPn);
        }
        if (this.record.caSupplier) {
            this.dataService.addMRUEntry('supplierMRU', this.record.caSupplier);
        }
        if (this.record.caContract) {
            this.dataService.addMRUEntry('contractMRU', this.record.caContract);
        }
        if (this.record.caWhoResp) {
            this.dataService.addMRUEntry('assignedToMRU', this.record.caWhoResp);
        }
        if (this.record.caProject) {
            this.dataService.addMRUEntry('projectMRU', this.record.caProject);
        }
        if (this.record.caProgramcode) {
            this.dataService.addMRUEntry('programCodeMRU', this.record.caProgramcode);
        }
    }

    prepParamsForReport () {
        let params = {
            "caType":              this.record.caType != undefined ? this.record.caType : "",
            "canumber":            this.record.caNumber != undefined ? this.record.caNumber : "",
            "siteCode":            this.record.siteCode != undefined ? this.record.siteCode : "",
            "caPn":                this.record.caPn != undefined ? this.record.caPn : "",
            "caLocation":          this.record.caLocation != undefined ? this.record.caLocation : "",
            "caWhoResp":           this.record.caWhoResp != undefined ? this.record.caWhoResp : "",
            "caSupplier":          this.record.caSupplier != undefined ? this.record.caSupplier : "",
            "caFactoryCode":       this.record.caFactoryCode != undefined ? this.record.caFactoryCode : "",
            "caContract":          this.record.caContract != undefined ? this.record.caContract : "",
            "caProject":           this.record.caProject != undefined ? this.record.caProject : "",
            "caPriority":          this.record.caPriority != undefined ? this.record.caPriority : "",
            "caProgramcode":       this.record.caProgramcode != undefined ? this.record.caProgramcode : "",
            "actionLetter":        this.record.actionLetter == 'T' ? true : false,
            "includeImage":        this.record.includeImage,
            "businessUnit":        this.userData.businessUnit,
            "caSupPn":             this.record.caSupPn ? this.record.caSupPn : "",
            "supplierSiteCodeMap": this.userData.supplierSiteCodeMap
        };

        return params;
    }

    updateSiteCode () {
        this.siteCodes = [ '' ];
        if (this.userData.restrictSupplier) {
            let supplier = this.record.caSupplier;
            for (var i in this.userData.supplierSiteCodeMap[supplier]) {
                this.siteCodes.push(this.userData.supplierSiteCodeMap[supplier][i]);
            }
        } else {
            this.validateSupplierAndGetSiteCodes();
        }
    }

    validateSupplierAndGetSiteCodes() {
        if (this.record && this.record.caSupplier) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.record.caSupplier
            };
            this.dataService.getSupplierName(params).then(data => {
                this.siteCodes = data.data.siteCodeList ? data.data.siteCodeList : [];
                if (this.siteCodes && this.record.siteCode && this.siteCodes.indexOf(this.record.siteCode) < 0) {
                    this.record.siteCode = "";
                }
            });
        }
    }

    setupReport() {
        this.record = {};
        this.record.actionLetter = 'F';
        this.record.includeImage = true;
    }

    openLocationFindForm() {
        angular.element('#locationQuery').modal('show');
        let findFormParams = {};
        findFormParams.moduleType = "CA";
        openLocationFindForm(this, findFormParams, false);
    }

    locationFindFormGridClickOK(data) {
        angular.element('#locationQuery').modal('hide');
        if (data && data[0] && data[0].locateCode) {
            this.record.caLocation = data[0].locateCode;
        }
    }

    openPartFind () {
        openPartNumberFindForm( this, true );
    }

    partNumberFindFormGridClickOK ( rowData ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (rowData && rowData[0] && rowData[0].partNumber) {
            this.record.caPn = rowData[0].partNumber;
        }
    }

    openProgramFindForm () {
        angular.element( '#programQuery' ).modal( 'show' );
        openProgramFindForm( this );
    }

    programFindFormGridClickOK ( selectedRow ) {
        angular.element( '#programQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0] && selectedRow[0].programCode) {
            this.record.caProgramcode = selectedRow[0].programCode;
        }
    }

    openFactoryFindForm () {
        angular.element( '#factoryQuery' ).modal( 'show' );
        openFactoryFindForm( this );
    }

    factoryFindFormGridClickOK ( selectedRow ) {
        angular.element( '#factoryQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0] && selectedRow[0].factoryCode) {
            this.record.caFactoryCode = selectedRow[0].factoryCode;
        }
    }

    openProjectFindForm () {
        angular.element( '#projectQuery' ).modal( 'show' );
        openProjectFindForm( this );
    }

    projectFindFormGridClickOK ( selectedRow ) {
        angular.element( '#projectQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0] && selectedRow[0].project) {
            this.record.caProject = selectedRow[0].project;
            this.record.caContract = selectedRow[0].contract;
            this.record.caPriority = selectedRow[0].priorityRating;
        }
    }

    openContractFindForm () {
        angular.element( '#contractQuery' ).modal( 'show' );
        openContractFindForm( this );
    }

    contractFindFormGridClickOK ( selectedRow ) {
        angular.element( '#contractQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0] && selectedRow[0].contract) {
            this.record.caContract = selectedRow[0].contract;
        }
    }

    openSupplierFindForm () {
        angular.element( '#supplierQuery' ).modal( 'show' );
        openSupplierFindForm( this );
    }

    supplierFindFormGridClickOK ( selectedRow ) {
        angular.element( '#supplierQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow.supplierNumber) {
            this.record.caSupplier = selectedRow.supplierNumber;
            this.updateSiteCode();
        }
    }

    openPersonApprovalGroupFindForm() {
        openPersonApprovalGroupModal(this, 'LOGIN_OR_APPROVAL_GROUP', false, false);
    }

    approvalGroupFindFormGridClickOK(selectedRow) {
        angular.element('#findAssigneeModel').modal('hide');
        if (selectedRow && selectedRow[0]) {
            if (selectedRow[0].apprGrp || selectedRow[0].description) {
                this.record.caWhoResp = selectedRow[0].apprGrp;
            } else if (selectedRow[0].loginId) {
                this.record.caWhoResp = selectedRow[0].loginId;
            }
        }
    }
}

export default caReportsLateLetterController;
