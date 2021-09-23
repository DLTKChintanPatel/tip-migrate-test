// LINT_TAG 5D9514561BB277A8BE1B2DBDCE8FD4042E6C5E927405489CFD2DC7AB13C08B54
'use strict';

import $log from 'hlog';
import ComponentController from '../../../../components.controller';

class CmNotificationTemplateController extends ComponentController {
    constructor(dataService, $state, $q, $scope, $timeout) {
        super('cmNotificationScreen', dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.segmentScope = $scope;
        this.viewOnly = (!this.userData.menuAccessMap["CMfrmCmNotificationTemplate1135"]
            || this.userData.menuAccessMap["CMfrmCmNotificationTemplate1135"].accessType !== 'E');

        this.vari = this.dataService.returnLanguage();
        this.timeout = $timeout;
        this.moduleType = 'CM';
        super.activate();
        let self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "cmList tip:logout" );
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
export default CmNotificationTemplateController;
