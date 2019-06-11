// LINT_TAG 55F7811CAFBF087435A170D8AAC955D05C1CB2A2689176979BE79D98922018A7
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