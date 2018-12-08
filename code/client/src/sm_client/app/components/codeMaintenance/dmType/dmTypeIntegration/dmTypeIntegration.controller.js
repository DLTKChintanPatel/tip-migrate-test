// LINT_TAG E99079E7E31C5E53A9C353C250EB8271F2A8CA0953AD22BF3A3964D41BFE2098
'use strict';
import $log from 'hlog';
import DmTypeController from '../dmType.controller';

class DmTypeIntegrationController extends DmTypeController {
	constructor(dataService, $state, dmTypeDomain, $stateParams, $q, $scope, $location, $timeout, dmTypeService) {
        super("dmTypeIntegration", dmTypeService, dataService, $state, dmTypeDomain, $stateParams, $q, $scope, $timeout);
		let self = this;
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.domain = dmTypeDomain;
        this.parentScope = $scope.$parent.$parent;
		this.dmTypeService = dmTypeService;

        $scope.$on( 'tip:logout', () => {
            $log.info( "dmTypeIntegration tip:logout" );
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


export default DmTypeIntegrationController;
