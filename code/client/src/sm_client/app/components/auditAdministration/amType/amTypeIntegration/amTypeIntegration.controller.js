// LINT_TAG 650EC2AC9628BC68D54CA3FFB4E3CBDDE296EED73016946A4630A91D07DB4ACB
'use strict';
import $log from 'hlog';
import AmTypeController from '../amType.controller';

class AmTypeIntegrationController extends AmTypeController {
	constructor(dataService, $state, amTypeDomain, $stateParams, $q, $scope, $location, $timeout, amTypeService) {
        super("amTypeIntegration", amTypeService, dataService, $state, amTypeDomain, $stateParams, $q, $scope, $timeout);
		let self = this;
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.domain = amTypeDomain;
        this.parentScope = $scope.$parent.$parent;
        this.amTypeService = amTypeService;
        this.statusCodeList = [];
        this.getSupplierStatusList();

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
    
    getSupplierStatusList() {
        const params = { 
            businessUnit: this.userData.businessUnit, 
            loginId: this.userData.loginId, 
            statusCodeType: "SUPPLIER" 
        };

        this.amTypeService.getSupplierStatusList(params).then(data => {
            if (!data.message && data.supplierStatusCodes && data.supplierStatusCodes.length) {
                this.statusCodeList = data.supplierStatusCodes.map(item => item.statusCode);
            }
        })
    }
}


export default AmTypeIntegrationController;
