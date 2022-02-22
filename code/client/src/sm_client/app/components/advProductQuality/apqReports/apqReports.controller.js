// LINT_TAG 306BAD45ED74EA538DE7606441F38DEA0E18749E4DB5FC56A5785F562BAE1614
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class ApqReportsController extends ComponentController {
    constructor(name, dataService, $state, $q, $scope, apqReportsDomain, apqReportsService, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);

        var self = this;
        this.scope = $scope;
        this.dataService = dataService;
        this.domain = apqReportsDomain;
        this.apqReportsService = apqReportsService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation(this);
        $scope.$on('tip:logout', () => {
            $log.info("apqreports tip:logout");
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

    getApqTypes() {
        var deferred = jQuery.Deferred();
        this.domain.activeApqTypes = [];
        this.domain.allApqTypes = [];
        var params = {
            "businessUnit": this.userData.businessUnit
        };
        this.apqReportsService.getApqTypesForReport(params).then(data => {
            $log.info('Received: ', data);
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                deferred.reject();
            } else {
                this.domain.activeApqTypes = data.activeApqTypes;
                this.domain.allApqTypes = data.allApqTypes;
                deferred.resolve();
            }
        });

        return deferred.promise();
    }
}
export default ApqReportsController;
