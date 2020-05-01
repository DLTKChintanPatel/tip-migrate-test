// LINT_TAG 1F65D3416627620D9ED2D63BF4A99F7FC7A7498E49215BE5B9036B571F57D09F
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
        this.nmpOptions = [ {
            "id":   'N',
            "name": this.vari[0].NMP_NO_MESSAGE
        }, {
            "id":   'M',
            "name": this.vari[0].NMP_MESSAGE
        }, {
            "id":   'P',
            "name": this.vari[0].NMP_PREVENT
        } ];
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
            "businessUnit":   this.userData.businessUnit,
            "loginId":        this.userData.loginId,
            "statusCodeType": "SUPPLIER"
        };

        this.amTypeService.getSupplierStatusList(params).then(data => {
            if (!data.message && data.supplierStatusCodes && data.supplierStatusCodes.length) {
                //this.statusCodeList = data.supplierStatusCodes.map(item => item.supplierStatus);
                this.statusCodeList = data.supplierStatusCodes;
                this.statusCodeList.sort((a, b) => (a.supplierStatus > b.supplierStatus) ? 1 : -1);
            }
        });
    }
}

export default AmTypeIntegrationController;
