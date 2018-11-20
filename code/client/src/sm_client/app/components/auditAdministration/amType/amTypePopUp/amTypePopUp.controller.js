// LINT_TAG 7E65D0573696983CF51AEC4A2E01287CDDFAE0F7CDBC2B8452C6D4C6900EF521
'use strict';
import $log from 'hlog';
import AmTypeController from '../amType.controller';

class AmTypePopUpController extends AmTypeController {
	constructor(dataService, $state, amTypeDomain, $stateParams, $q, $scope, $location, $timeout, amTypeService) {
        super("amTypePopUp", amTypeService, dataService, $state, amTypeDomain, $stateParams, $q, $scope, $timeout);
		let self = this;
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.domain = amTypeDomain;
        this.parentScope = $scope.$parent.$parent;
		this.amTypeService = amTypeService;

        $scope.$on( 'tip:logout', () => {
            $log.info( "amTypePopUp tip:logout" );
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


export default AmTypePopUpController;
