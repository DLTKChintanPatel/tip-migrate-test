// LINT_TAG 570EB4F6A9CB9AD8FF29D6DC7939BF7DB5DD29F33CF2E920DB58BF8D66818E1E
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class SnReportsController extends ComponentController {
    constructor(name, dataService, $state, $q, $scope, snReportsDomain, snReportsService, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);

        var self = this;
        this.scope = $scope;
        this.dataService = dataService;
        this.domain = snReportsDomain;
        this.snReportsService = snReportsService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();

        $scope.$on('tip:logout', () => {
            $log.info("snreports tip:logout");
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

    getCmTypes() {
        var deferred = this.$q.defer();
        this.domain.activeCmTypes = [];
        this.domain.allCmTypes = [];
        var params = {
            "businessUnit": this.userData.businessUnit
        };
        this.snReportsService.getCmTypesForReport(params).then(data => {
            $log.info('Received: ', data);
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                deferred.reject();
            } else {
                this.domain.activeCmTypes = data.activeCmTypes;
                this.domain.allCmTypes = data.allCmTypes;
                deferred.resolve();
            }
        });

        return deferred.promise;
    }
}
export default SnReportsController;
