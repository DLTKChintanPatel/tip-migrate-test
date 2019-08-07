// LINT_TAG 862AC73F95D11BEA3B7D378F35E8C0C9110255CD1CD0053E6ACD01E28950538F
'use strict';
import ComponentController from '../../components.controller';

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
    }
}
export default dmNotificationTemplateController;
