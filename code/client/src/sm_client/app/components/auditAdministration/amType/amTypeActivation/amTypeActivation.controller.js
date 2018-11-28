// LINT_TAG 4CAE8D68B774A6910D120604C36D66D9B4CD7EAB2630369B2FE22641C2FE0A15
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
