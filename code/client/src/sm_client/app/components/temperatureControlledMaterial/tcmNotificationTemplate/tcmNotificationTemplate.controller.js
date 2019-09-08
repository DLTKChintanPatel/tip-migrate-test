// LINT_TAG FAC8090768E27093F1B4AFEE18E1CD09B51A021DA873FBD35F90E5A58D57CA75
'use strict';
import ComponentController from '../../components.controller';

class TcmNotificationTemplateController extends ComponentController {
    constructor(dataService, $state, $q, $scope, $timeout) {
        super('tcmNotificationScreen', dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.segmentScope = $scope;
        this.viewOnly = !this.userData.menuAccessMap["TCMfrmNotificationTemplate1010"] || this.userData.menuAccessMap["TCMfrmNotificationTemplate1010"].accessType !== 'E';
        this.vari = this.dataService.returnLanguage();
        this.timeout = $timeout;
        this.moduleType = 'TCM';
    }
}

export default TcmNotificationTemplateController;
