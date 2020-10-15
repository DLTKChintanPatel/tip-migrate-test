// LINT_TAG FD0A9DEE649CFF0F381C1D216D48820109FAF7BF46143E034379EC62E646ACAB
'use strict';
import $log from 'hlog';
import ComponentController from '../../../components.controller';

class CaReportsController extends ComponentController {
    constructor(name, dataService, careportsdomain, careportsservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = careportsdomain;
        this.careportsservice = careportsservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.segmentScope = $scope;

        this.vari = this.dataService.returnLanguage();
        this.timeout = $timeout;
        var self = this;

        super.activate();
        $scope.$on('tip:logout', () => {
            $log.info("careports tip:logout");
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

    getCaTypes() {
        var deferred =  jQuery.Deferred();
        this.domain.activeCaTypes  = [];
        this.domain.allCaTypes = [];
        var params = {
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getCaTypesForReport(params).then(result => result.data).then(data => {
            $log.info( 'Received: ', data );
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                angular.element('#warningModalCaReports').modal('show');
                deferred.reject();
            } else {
                this.domain.activeCaTypes = data.activeCaTypes;
                this.domain.allCaTypes = data.allCaTypes;
                deferred.resolve();
            }
        });

        return deferred.promise();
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
}
export default CaReportsController;
