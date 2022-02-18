// LINT_TAG 1518F89D97D1691D5514AB366783438C147CC96C37C5DB902C48AEB1B83F4A8F
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class FmeReportsController extends ComponentController {
    constructor(name, dataService, $state, $q, $scope, fmeReportsDomain, fmeReportsService, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);

        var self = this;
        this.scope = $scope;
        this.dataService = dataService;
        this.domain = fmeReportsDomain;
        this.fmeReportsService = fmeReportsService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation(self);

        $scope.$on('tip:logout', () => {
            $log.info("fmereports tip:logout");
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

    getFmeTypes() {
        var deferred = jQuery.Deferred();
        this.domain.activeFmeTypes = [];
        this.domain.allFmeTypes = [];
        var params = {
            "businessUnit": this.userData.businessUnit
        };
        this.fmeReportsService.getFmeTypesForReport(params).then(data => {
            $log.info('Received: ', data);
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                deferred.reject();
            } else {
                this.domain.activeFmeTypes = data.activeFmeTypes;
                this.domain.allFmeTypes = data.allFmeTypes;
                deferred.resolve();
            }
        });

        return deferred.promise();
    }
}
export default FmeReportsController;
