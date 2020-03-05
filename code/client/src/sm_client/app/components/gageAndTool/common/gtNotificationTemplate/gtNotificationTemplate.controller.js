// LINT_TAG 95685D2CA2E52DA7CD61FA09016F5F705D5BB9CBDDCF393330B6B28594FD2081

'use strict';
import ComponentController from '../../../components.controller';
import $log from 'hlog';

class gtNotificationTemplateController extends ComponentController {
    constructor(dataService, $state, $q, $scope, $timeout) {
        super('gtNotificationScreen', dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.segmentScope = $scope;

        this.viewOnly = !this.userData.menuAccessMap["GTfrmNotificationTemplate475"] || this.userData.menuAccessMap["GTfrmNotificationTemplate475"].accessType !== 'E';

        this.vari = this.dataService.returnLanguage();
        this.timeout = $timeout;
        this.moduleType = 'GT';
        var self = this;

        $scope.$on('tip:logout', () => {
            $log.info("gtNotificationtemplate tip:logout");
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
export default gtNotificationTemplateController;
