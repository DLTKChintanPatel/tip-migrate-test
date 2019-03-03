// LINT_TAG DA44910D246A09CC7D0FA8069DCFD1F4307977E6E8C0EE7B9D40FFA9884564AA
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import chIdentificationService from '../../../../../chIdentification/chIdentification.svc';
import controller from '../../../../../chIdentification/chIdentification.controller';
import template from '../../../../../chIdentification/chIdentification.html!text';

let chTypeUiConfigIdentificationComponent = function(){
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

let chTypeUiConfigIdentification = angular.module( 'chTypeUiConfigIdentification', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.chtype.chtypeuiconfig.identification', {
                "url":      '/identification',
                "template": '<chtypeuiconfigidentification></chtypeuiconfigidentification>'
            } );
    } )
    .directive( 'chtypeuiconfigidentification', chTypeUiConfigIdentificationComponent )
    .factory( 'chIdentificationService', chIdentificationService.factory );

export default chTypeUiConfigIdentification;