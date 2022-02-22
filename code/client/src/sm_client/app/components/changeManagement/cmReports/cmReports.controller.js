// LINT_TAG FA30342979D09A1428B6A7A118825F843A1CAE0B0FAC2DFD0258E6F0D0A2D0E5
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
        this.supplierRestricted = this.getSupplierRestrictionInformation(this).supplierRestricted;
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
        var deferred = this.$q.defer();
        this.domain.activeCmTypes = [];
        this.domain.allCmTypes = [];
        var params = {
            "businessUnit": this.userData.businessUnit
        };
        this.cmReportsService.getCmTypesForReport(params).then(data => {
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
export default CmReportsController;
