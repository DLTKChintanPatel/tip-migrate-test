// LINT_TAG D293729CE34B06B31557A42BC41809C38C740280169782FDA9EECD20C658FFFB
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class RskReportsController extends ComponentController {
    constructor(name, dataService, $state, $q, $scope, rskReportsDomain, rskReportsService, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);

        var self = this;
        this.scope = $scope;
        this.dataService = dataService;
        this.domain = rskReportsDomain;
        this.rskReportsService = rskReportsService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();

        $scope.$on('tip:logout', () => {
            $log.info("rskreports tip:logout");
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

    getRskTypes() {
        var deferred = jQuery.Deferred();
        this.domain.activeRskTypes = [];
        this.domain.allRskTypes = [];
        var params = {
            "businessUnit": this.userData.businessUnit
        };
        this.rskReportsService.getRskTypesForReport(params).then(data => {
            $log.info('Received: ', data);
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                deferred.reject();
            } else {
                this.domain.activeRskTypes = data.activeRskTypes;
                this.domain.allRskTypes = data.allRskTypes;
                deferred.resolve();
            }
        });

        return deferred.promise();
    }
}
export default RskReportsController;
