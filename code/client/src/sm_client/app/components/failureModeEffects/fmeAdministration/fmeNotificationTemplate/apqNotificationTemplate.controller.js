// LINT_TAG C7C37EFC288E37D32C93E3A0CFB84A2CDE57F4F7A77B5B96C6BF9097ED5A419E
'use strict';

import $log from 'hlog';
import ComponentController from '../../../components.controller';

class FmeNotificationTemplateController extends ComponentController {
    constructor(dataService, $state, $q, $scope, $timeout) {
        super('fmeNotificationScreen', dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.segmentScope = $scope;
        this.viewOnly = (!this.userData.menuAccessMap["FMEfrmNotificationTemplate1080"]
            || this.userData.menuAccessMap["FMEfrmNotificationTemplate1080"].accessType !== 'E');

        this.vari = this.dataService.returnLanguage();
        this.timeout = $timeout;
        this.moduleType = 'FME';
        super.activate();
        let self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "fmeList tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );
    }
}
export default FmeNotificationTemplateController;
