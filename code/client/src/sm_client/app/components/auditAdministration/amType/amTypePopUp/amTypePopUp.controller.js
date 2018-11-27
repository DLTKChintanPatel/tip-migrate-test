// LINT_TAG 28947A4E2131DFDCCD8E8306A0847CA6F6DACF321AE6E062ABA965B23C2B6803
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
