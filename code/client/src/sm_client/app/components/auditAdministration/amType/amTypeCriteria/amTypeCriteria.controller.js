// LINT_TAG 7B2C6DACB057CD757A6EF4763137FA10E8A9D7568596F9F58B9F8D7FC6B3E20A
'use strict';
import $log from 'hlog';
import AmTypeController from '../amType.controller';

class AmTypeCriteriaController extends AmTypeController{
	constructor(dataService, $state, amTypeDomain, $stateParams, $q, $scope, $location, $timeout, amTypeService) {
        super("amTypeCriteria", amTypeService, dataService, $state, amTypeDomain, $stateParams, $q, $scope, $timeout);
		let self = this;
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.domain = amTypeDomain;
        this.parentScope = $scope.$parent.$parent;
		this.amTypeService = amTypeService;
		this.displayOrderRange = Array.from(Array(5), (_, i) => i + 1);

        $scope.$on( 'tip:logout', () => {
            $log.info( "amTypeCriteria tip:logout" );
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


export default AmTypeCriteriaController;
