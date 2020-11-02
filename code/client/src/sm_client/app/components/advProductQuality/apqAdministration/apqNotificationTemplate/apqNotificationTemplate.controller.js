// LINT_TAG 11860C340FAEC7E6B135D514A9B59A8A2FC5DE38E3E395D7DFE7879586BD3761
'use strict';

import $log from 'hlog';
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
        super.activate();
        let self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "apqList tip:logout" );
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
export default ApqNotificationTemplateController;
