// LINT_TAG 3B0901862202A59C7A3992B5682CEFD8D482A3958D834D7758AECD1A4FCC278B
'use strict';
import ComponentController from '../../../components.controller';

class ApqNotificationTemplateController extends ComponentController {
    constructor(dataService, $state, $q, $scope, $timeout) {
        super('apqNotificationScreen', dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.segmentScope = $scope;
        this.viewOnly = (!this.userData.menuAccessMap["APQfrmNotificationTemplate1080"]
            || this.userData.menuAccessMap["APQfrmNotificationTemplate1080"].accessType !== 'E');

        this.vari = this.dataService.returnLanguage();
        this.timeout = $timeout;
        this.moduleType = 'APQ';
    }
}
export default ApqNotificationTemplateController;
