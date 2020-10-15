// LINT_TAG CDF935FE43DEE35B754F1716DC7D8A59423FE675FF124533FD04ADE5E619C713
'use strict';
import ComponentController from '../../../components.controller';
import $log from 'hlog';

class snNotificationTemplateController extends ComponentController {
    constructor(dataService, $state, $q, $scope, $timeout) {
        super('snNotificationScreen', dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.segmentScope = $scope;

        this.viewOnly = !this.userData.menuAccessMap["SNfrmNotificationTemplate482"] || this.userData.menuAccessMap["SNfrmNotificationTemplate482"].accessType !== 'E';

        this.vari = this.dataService.returnLanguage();
        this.timeout = $timeout;
        this.moduleType = 'SN';
        var self = this;

        super.activate();

        $scope.$on('tip:logout', () => {
            $log.info("snNotificationtemplate tip:logout");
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
export default snNotificationTemplateController;
