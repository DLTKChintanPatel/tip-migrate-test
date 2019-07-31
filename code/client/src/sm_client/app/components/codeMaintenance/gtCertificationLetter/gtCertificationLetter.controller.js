// LINT_TAG 9DC3ABCBF774160108099E429FD3A8B8C437E83DE9CF92DE4A35B8ED88561D07
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class gtCertificationLetterController extends CodeMaintenanceController {
    constructor(gtCertificationLetterService, dataService, $state, codemaintenancedomain, $stateParams, $q, $scope) {
        super('gtCertificationLetter', dataService, codemaintenancedomain, $state, $stateParams, $q, $scope);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = codemaintenancedomain;
        this.gtCertificationLetterService = gtCertificationLetterService;
        this.record = [];
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        this.activate();
    }

    activate() {
        this.record.showImage = false;
    }

    triggerReport() {
        let params = {
            "gtsn":         this.record.gtsn,
            "businessUnit": this.userData.businessUnit,
        };
        this.gtCertificationLetterService.getCalRecord(params)
            .then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningCertLetter').modal('show');
                } else {
                    if (data.gtCalRecord && data.gtCalRecord.calComplete && data.gtCalRecord.calComplete === "T") {
                        this.downloadReport();
                    } else {
                        this.warningMessage = this.vari[0].ENTER_VALID_CLOSED_GTSN;
                        angular.element('#warningCertLetter').modal('show');
                    }
                }
            });
    }

    downloadReport () {
        let form = this.constructDownloadForm();
        form.submit();
        document.body.removeChild( form );
        return;
    }

    constructDownloadForm () {
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + 'gt/gtCertificationLetter';
        var form = document.createElement( "form" );
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        this.addFieldsToDownloadForm( form );

        document.body.appendChild( form );

        return form;
    }

    addFieldsToDownloadForm ( form ) {
        let params = this.prepParamsForReport();

        Object.keys( params ).forEach( function ( key ) {
            var value = params[key];

            var hiddenField = document.createElement( "input" );
            hiddenField.setAttribute( "type", "hidden" );
            hiddenField.setAttribute( "name", key );
            hiddenField.setAttribute( "value", value );

            form.appendChild( hiddenField );
        } );
    }

    prepParamsForReport () {
        let params = {
            "gtsn":         this.record.gtsn,
            "showImage":    this.record.showImage,
            "businessUnit": this.userData.businessUnit,
        };

        return params;
    }
}

export default gtCertificationLetterController;
