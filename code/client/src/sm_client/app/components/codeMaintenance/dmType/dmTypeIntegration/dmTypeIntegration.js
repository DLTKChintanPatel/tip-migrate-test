'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmTypeIntegrationComponent from './dmTypeIntegration.component';
import dmTypeIntegrationService from './dmTypeIntegration.svc';

let dmtypeintegration = angular.module( 'dmtypeintegration', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmtype.dmtypeintegration', {
                //"abstract": true,
                "url":      '/type',
                "template": '<dmtypeintegration></dmtypeintegration>'
            } );
    } )
    .directive( 'dmtypeintegration', dmTypeIntegrationComponent )
    .factory( 'dmTypeIntegrationService', dmTypeIntegrationService.factory );
export default dmtypeintegration;