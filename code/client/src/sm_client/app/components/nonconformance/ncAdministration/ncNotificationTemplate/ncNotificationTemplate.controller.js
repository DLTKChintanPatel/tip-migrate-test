// LINT_TAG 4B3E7F8003C5C66295D5BBB23CCC101A9C926C1F0C51584A90711FEC1939A368
'use strict';
import ComponentController from '../../../components.controller';

class ncNotificationTemplateController extends ComponentController {
    constructor(dataService, $state, $q, $scope, $timeout) {
        super('ncNotificationScreen', dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.segmentScope = $scope;

        this.viewOnly = !this.userData.menuAccessMap["NCfrmNotificationTemplate372"] || this.userData.menuAccessMap["NCfrmNotificationTemplate372"].accessType !== 'E';

        this.vari = this.dataService.returnLanguage();
        this.timeout = $timeout;
        this.moduleType = 'NC';
    }
}
export default ncNotificationTemplateController;
