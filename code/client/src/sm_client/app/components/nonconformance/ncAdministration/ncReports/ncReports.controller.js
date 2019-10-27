// LINT_TAG 8FB38AAF72FBC0B88E3F4B5E869C3B7FE3B21D979660E9528C5401BE0FAF18E3
'use strict';
import $log from './ncWorkOrderSpecificRouter/node_modules/hlog';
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
}
export default NcReportsController;