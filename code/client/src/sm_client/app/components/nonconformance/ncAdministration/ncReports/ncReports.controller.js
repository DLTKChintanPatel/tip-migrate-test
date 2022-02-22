// LINT_TAG 440EAED9F43ED73E0360EDF1E24131CDE0734B305380D450B0B75B16C1C90422
'use strict';
import $log from 'hlog';
import ComponentController from '../../../components.controller';

class NcReportsController extends ComponentController {
    constructor(name, dataService, ncreportsdomain, ncreportsservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = ncreportsdomain;
        this.ncreportsservice = ncreportsservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.segmentScope = $scope;

        this.vari = this.dataService.returnLanguage();
        this.timeout = $timeout;
        var self = this;
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation(this);
        this.supplierRestricted = this.domain.supplierRestrictionObj.supplierRestricted;
        $scope.$on('tip:logout', () => {
            $log.info("ncreports tip:logout");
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

    getDownloadOptions() {
        var options = [
            { 'value': 'PDF', 'text': this.vari[0].PDF_FILE },
            { 'value': 'EXCEL', 'text': this.vari[0].EXCEL_FILE }
        ];
        return options;
    }

    downloadReport() {
        if (this.domain.downloadReportScope) {
            this.domain.downloadReportScope.downloadReport();
        }
    }

    getNcTypes() {
        var deferred =  jQuery.Deferred();
        this.domain.activeNcTypes  = [];
        this.domain.allNcTypes = [];
        var params = {
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getNcTypesForReport(params).then(result => result.data).then(data => {
            $log.info( 'Received: ', data );
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                angular.element('#warningModal').modal('show');
                deferred.reject();
            } else {
                this.domain.activeNcTypes = data.activeNcTypes;
                this.domain.allNcTypes = data.allNcTypes;
                deferred.resolve();
            }
        });

        return deferred.promise();
    }
}
export default NcReportsController;
