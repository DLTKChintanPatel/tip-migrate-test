// LINT_TAG B964DF1E27DB824702C65ED2C313AFADE361C8306ED16A85510E2693F1EDD0E3
'use strict';
import ComponentController from '../../../components.controller';

class caNotificationTemplateController extends ComponentController {
    constructor(dataService, $state, $q, $scope, $timeout) {
        super('caNotificationScreen', dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.segmentScope = $scope;

        this.viewOnly = !this.userData.menuAccessMap["CAfrmNotificationTemplate416"] || this.userData.menuAccessMap["CAfrmNotificationTemplate416"].accessType !== 'E';

        this.vari = this.dataService.returnLanguage();
        this.timeout = $timeout;
        this.moduleType = 'CA';
    }
}
export default caNotificationTemplateController;
