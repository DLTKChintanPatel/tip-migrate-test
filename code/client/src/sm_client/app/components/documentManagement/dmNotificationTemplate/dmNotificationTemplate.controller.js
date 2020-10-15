// LINT_TAG 23F43B7730B320F4C7D904949B34219350209CC510C12E41D9BC9862CDF6EF6C
'use strict';
import ComponentController from '../../components.controller';
import $log from 'hlog';

class dmNotificationTemplateController extends ComponentController {
    constructor(dataService, $state, $q, $scope, $timeout) {
        super('dmNotificationScreen', dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.segmentScope = $scope;

        this.viewOnly = !this.userData.menuAccessMap["DMfrmNotificationTemplate651"] || this.userData.menuAccessMap["DMfrmNotificationTemplate651"].accessType !== 'E';

        this.vari = this.dataService.returnLanguage();
        this.timeout = $timeout;
        this.moduleType = 'DM';
        var self = this;

        super.activate();

        $scope.$on('tip:logout', () => {
            $log.info("dmNotificationtemplate tip:logout");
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
export default dmNotificationTemplateController;
