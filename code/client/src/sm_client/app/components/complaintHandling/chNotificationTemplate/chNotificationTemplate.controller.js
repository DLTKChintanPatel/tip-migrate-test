// LINT_TAG 4B7C44211092165C7BA19C8CDF72B2F734A0A220E174BD3060A67BB2CF827A44
'use strict';
import ComponentController from '../../components.controller';

class chNotificationTemplateController extends ComponentController {
    constructor(dataService, $state, $q, $scope, $timeout) {
        super('chNotificationScreen', dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.segmentScope = $scope;

        this.viewOnly = !this.userData.menuAccessMap["CHfrmNotificationTemplate506"] || this.userData.menuAccessMap["CHfrmNotificationTemplate506"].accessType !== 'E';

        this.vari = this.dataService.returnLanguage();
        this.timeout = $timeout;
        this.moduleType = 'CH';
    }
}
export default chNotificationTemplateController;
