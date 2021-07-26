// LINT_TAG 7F0C9CF0F2ADBCD64A6CC651784F3D4983047B5910E53F4CE9934C9805CACD38

'use strict';
import ComponentController from '../../../components.controller';
import $log from 'hlog';

class gtNotificationTemplateController extends ComponentController {
    constructor(dataService, $state, $q, $scope, $timeout) {
        super('gtNotificationScreen', dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.segmentScope = $scope;

        this.viewOnly = !this.userData.gtData.gtAccessMap.GTfrmNotificationTemplate475 || this.userData.gtData.gtAccessMap.GTfrmNotificationTemplate475.accessType !== 'E';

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
