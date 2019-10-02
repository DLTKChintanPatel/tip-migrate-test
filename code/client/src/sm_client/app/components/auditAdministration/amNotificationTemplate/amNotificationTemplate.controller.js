// LINT_TAG 2F78B478491020A8EE4440E98F0D6FA20E8F792E3CD26A5A04DB92A25B60A4A3
'use strict';
import ComponentController from '../../components.controller';

class amNotificationTemplateController extends ComponentController {
    constructor(dataService, $state, $q, $scope, $timeout) {
        super('amNotificationScreen', dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.segmentScope = $scope;

        this.viewOnly = false;
        this.viewOnly = !this.userData.menuAccessMap["AMfrmNotificationTemplate472"] || this.userData.menuAccessMap["AMfrmNotificationTemplate472"].accessType !== 'E';

        this.vari = this.dataService.returnLanguage();
        this.timeout = $timeout;
        this.moduleType = 'AM';
    }
}
export default amNotificationTemplateController;