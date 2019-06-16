// LINT_TAG 5A2C3C5524FBB64561F90F399DB9086D7D405613EF211A096413C9B59A0D4FC0
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import hostMappingComponent from './hostMapping.component';
import hostMappingService from './hostMapping.svc';
let hostMapping = angular.module( 'interfaceHostMapping', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.configurationinterface.hostmapping', {
                //"abstract": true,
                "url":      '/hostmapping',
                "template": '<hostmapping></hostmapping>'
            } );
    } )
    .directive('hostmapping', hostMappingComponent)
    .factory( 'hostMappingService', hostMappingService.factory );
export default hostMapping;