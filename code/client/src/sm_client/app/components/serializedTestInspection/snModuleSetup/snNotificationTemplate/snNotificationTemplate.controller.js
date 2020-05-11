// LINT_TAG A7E8D3B4999512439558C354489E64D3DE2560B56335BD2811084F4AE8064ED5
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
