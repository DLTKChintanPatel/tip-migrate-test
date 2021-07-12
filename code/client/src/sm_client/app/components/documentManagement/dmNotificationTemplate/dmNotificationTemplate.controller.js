// LINT_TAG 17C04FB74295DC1894829250965A65EF5CC74FDB3073E7C26B8245474E7D79B7
'use strict';
import ComponentController from '../../components.controller';
import $log from 'hlog';

class dmNotificationTemplateController extends ComponentController {
    constructor(dataService, $state, $q, $scope, $timeout) {
        super('dmNotificationScreen', dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.segmentScope = $scope;

        this.vari = this.dataService.returnLanguage();
        this.validateUnAuthorizedAccess("DMfrmNotificationTemplate651", "NOT_AUTHORIZED");

        this.viewOnly = !this.userData.menuAccessMap["DMfrmNotificationTemplate651"] || this.userData.menuAccessMap["DMfrmNotificationTemplate651"].accessType !== 'E';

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
