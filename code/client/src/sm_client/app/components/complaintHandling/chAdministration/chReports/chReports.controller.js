// LINT_TAG A4C58FA89CC99828A564596CC509560CF3869EFABE0CE9528597AD8621B0CAE4
'use strict';
import $log from 'hlog';
import ComponentController from '../../../components.controller';

class ChReportsController extends ComponentController {
    constructor(name, dataService, chreportsdomain, chreportsservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = chreportsdomain;
        this.chreportsservice = chreportsservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.segmentScope = $scope;
        this.messageDialogBoxService = messageDialogBoxService;

        this.vari = this.dataService.returnLanguage();
        this.timeout = $timeout;
        var self = this;
        $scope.$on('tip:logout', () => {
            $log.info("chreports tip:logout");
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
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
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
export default ChReportsController;