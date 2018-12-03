'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmTypeValidationComponent from './dmTypeValidation.component';
import dmTypeValidationService from './dmTypeValidation.svc';

let dmtypevalidation = angular.module( 'dmtypevalidation', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmtype.dmtypevalidation', {
                //"abstract": true,
                "url":      '/validation',
                "template": '<dmtypevalidation></dmtypevalidation>'
            } );
    } )
    .directive( 'dmtypevalidation', dmTypeValidationComponent )
    .factory( 'dmTypeValidationService', dmTypeValidationService.factory );
export default dmtypevalidation;