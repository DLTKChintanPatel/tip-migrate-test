// LINT_TAG ECA9F9DC189A0479B5E07D9EF71F8C68A9AFE8318E9F8DA32185996D469052BE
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
