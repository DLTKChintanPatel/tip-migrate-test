// LINT_TAG B91A8C14ED5E93DCD9E0F4D939B66D42C3077B22C74FFC8E97ADC8817093C1BF
'use strict';
import $log from 'hlog';
import AmTypeController from '../amType.controller';

class AmTypeEscalationController extends AmTypeController {
	constructor(dataService, $state, amTypeDomain, $stateParams, $q, $scope, $location, $timeout, amTypeService) {
        super("amTypeEscalation", amTypeService, dataService, $state, amTypeDomain, $stateParams, $q, $scope, $timeout);
		let self = this;
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.domain = amTypeDomain;
        this.parentScope = $scope.$parent.$parent;
		this.amTypeService = amTypeService;

        $scope.$on( 'tip:logout', () => {
            $log.info( "amTypeEscalation tip:logout" );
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


export default AmTypeEscalationController;
