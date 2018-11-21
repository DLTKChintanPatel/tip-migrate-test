// LINT_TAG 78CA96C5CE475FD823B68B33FEC22A25282F67B01044A8B1E7EE99804DB20087
'use strict';
import $log from 'hlog';
import AmTypeController from '../amType.controller'

class AmTypeActivationController extends AmTypeController {
	constructor(amTypeActivationService, dataService, $state, amTypeDomain, $stateParams, $q, $scope, $location, $timeout, amTypeService) {
        super("amTypeActivation", amTypeService, dataService, $state, amTypeDomain, $stateParams, $q, $scope, $timeout);
		let self = this;
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.domain = amTypeDomain;
        this.amTypeActivationService = amTypeActivationService;
        this.parentScope = $scope.$parent.$parent;
		this.amTypeService = amTypeService;
        this.frequencyTypeList = ['D', 'W', 'M', 'Y']

        $scope.$on( 'tip:logout', () => {
            $log.info( "amTypeIntegration tip:logout" );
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


export default AmTypeActivationController;
