
'use strict';
import ComponentController from '../../../components.controller';

class gtNotificationTemplateController extends ComponentController {
    constructor(dataService, $state, $q, $scope, $timeout) {
        super('gtNotificationScreen', dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.segmentScope = $scope;

        // this.viewOnly = !this.userData.menuAccessMap["NCfrmNotificationTemplate372"] || this.userData.menuAccessMap["NCfrmNotificationTemplate372"].accessType !== 'E';

        this.vari = this.dataService.returnLanguage();
        this.timeout = $timeout;
        this.moduleType = 'GT';
    }
}
export default gtNotificationTemplateController;
