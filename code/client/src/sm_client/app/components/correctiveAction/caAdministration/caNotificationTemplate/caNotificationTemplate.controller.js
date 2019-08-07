// LINT_TAG 155B98D0CC34B90C45A32B5EFAB18DC372340251B3EE7317DA2637800C312570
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
