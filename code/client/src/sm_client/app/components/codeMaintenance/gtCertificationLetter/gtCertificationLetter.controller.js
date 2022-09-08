// LINT_TAG BD2D1F792C28DF717E2BB2E509AD851AAE7F90EE3306F1C6F7AA26C9E78EF327
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';
import { downloadFileFromServer } from '../../common/downloadFile/downloadFile.controller';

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
        /* Initial reportType for download form selector (*.xls or *.pdf) */
        this.domain.reportType = { 'value': 'PDF', 'text': '{{vm.vari[0].PDF_FILE}}' };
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
                        this.domain.downloadReportScope = this;
                        angular.element('#downloadCommentsModel').modal('show');
                    } else {
                        this.warningMessage = this.vari[0].ENTER_VALID_CLOSED_GTSN;
                        angular.element('#warningCertLetter').modal('show');
                    }
                }
            });
    }

    downloadReport () {
        angular.element('#downloadCommentsModel').modal('hide');
        downloadFileFromServer('POST', 'gt/gtCertificationLetter', this.prepParamsForReport());
        this.domain.downloadReportScope = undefined;
    }

    prepParamsForReport () {
        let params = {
            "gtsn":            this.record.gtsn,
            "showImage":       this.record.showImage,
            "businessUnit":    this.userData.businessUnit,
            "isReportTypePDF": this.domain.reportType.value == "PDF"
        };

        return params;
    }
}

export default gtCertificationLetterController;
