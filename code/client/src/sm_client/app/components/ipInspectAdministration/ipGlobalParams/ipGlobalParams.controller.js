// LINT_TAG 7381AB9EF31E4718056967A31CBA296D67EE53D1A1203C12BFBFE957EAF507C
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
