// LINT_TAG F6992C3685ECC47767DFD22A9BFB7C20E99BE9FF469DD4E3D6AB4B1E1F892541
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import chIdentificationService from '../../../../../chIdentification/chIdentification.svc';
import controller from '../../../../../chIdentification/chIdentification.controller';
import template from '../../../../../chIdentification/chIdentification.html!text';

let chTypeUiConfigIdentificationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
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