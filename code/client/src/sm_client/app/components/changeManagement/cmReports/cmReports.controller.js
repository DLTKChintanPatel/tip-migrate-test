// LINT_TAG 6D700C07D676CB19C548CEEF62E7199F798C6CB658336DA6E5BD800F84236810
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class CmReportsController extends ComponentController {
    constructor(name, dataService, $state, $q, $scope, cmReportsDomain, cmReportsService, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);

        var self = this;
        this.scope = $scope;
        this.dataService = dataService;
        this.domain = cmReportsDomain;
        this.cmReportsService = cmReportsService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();

        $scope.$on('tip:logout', () => {
            $log.info("cmreports tip:logout");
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
        var deferred = jQuery.Deferred();
        this.domain.activeCmTypes = [];
        this.domain.allCmTypes = [];
        var params = {
            "businessUnit": this.userData.businessUnit
        };
        this.cmReportsService.getCmTypesForReport(params).then(data => {
            $log.info('Received: ', data);
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                deferred.reject();
            } else {
                this.domain.activeCmTypes = data.activeCmTypes;
                this.domain.allCmTypes = data.allCmTypes;
                deferred.resolve();
            }
        });

        return deferred.promise();
    }
}
export default CmReportsController;
