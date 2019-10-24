// LINT_TAG 4B3381B0FA6B4775A30728A4BEC9D177EF0E8D07F4977491868309CCF290225E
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
