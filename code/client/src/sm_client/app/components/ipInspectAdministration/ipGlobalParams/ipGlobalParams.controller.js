// LINT_TAG F1E6DF4346B3BCE8A6226E1DD8FFF5E7661ACAD0FAE1346E149D463F61B6A2E3
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class IpGlobalParamsController extends ComponentController {
    constructor ( name, dataService, ipglobalparamsdomain, ipglobalparamsservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = ipglobalparamsdomain;
        this.Scope = $scope.vm;
        this.critCodeScope = $scope;
        this.$state = $state;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.ipGlobalParamsService = ipglobalparamsservice;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }
        let self = this;

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        // this.getRiSetup();
        // this.gridCanEdit = false
        // this.isCritCreated = false
    }


}

export default IpGlobalParamsController;
