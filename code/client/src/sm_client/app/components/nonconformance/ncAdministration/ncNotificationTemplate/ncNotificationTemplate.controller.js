// LINT_TAG 95A1CA6398FA6DB544EF9A4FC719C2BE6E4C838043F3A742445BEAA2482AE969
'use strict';
import ComponentController from '../../../components.controller';
import $log from 'hlog';

class ncNotificationTemplateController extends ComponentController {
    constructor(dataService, $state, $q, $scope, $timeout) {
        super('ncNotificationScreen', dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.segmentScope = $scope;

        this.viewOnly = !this.userData.menuAccessMap["NCfrmNotificationTemplate372"] || this.userData.menuAccessMap["NCfrmNotificationTemplate372"].accessType !== 'E';

        this.vari = this.dataService.returnLanguage();
        this.timeout = $timeout;
        this.moduleType = 'NC';
        var self = this;

        $scope.$on('tip:logout', () => {
            $log.info("ncNotificationtemplate tip:logout");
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
}
export default ncNotificationTemplateController;
