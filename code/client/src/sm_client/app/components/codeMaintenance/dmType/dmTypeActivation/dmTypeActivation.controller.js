// LINT_TAG 8202332B7C63DA8CE15F12021055ED01E8F6B6627B30120BAEE106646ED6E887
'use strict';
import $log from 'hlog';
import DmTypeController from '../dmType.controller'

class DmTypeActivationController extends DmTypeController {
	constructor(dmTypeActivationService, dataService, $state, dmTypeDomain, $stateParams, $q, $scope, $location, $timeout, dmTypeService) {
        super("dmTypeActivation", dmTypeService, dataService, $state, dmTypeDomain, $stateParams, $q, $scope, $timeout);
		let self = this;
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.domain = dmTypeDomain;
        this.dmTypeActivationService = dmTypeActivationService;
        this.parentScope = $scope.$parent.$parent;
		this.dmTypeService = dmTypeService;
        this.frequencyTypeList = ['D', 'W', 'M', 'Y']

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


export default DmTypeActivationController;
