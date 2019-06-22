'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gtTypeValidationComponent from './gtTypeValidation.component';
// import gtTypeValidationService from "./gtTypeValidationService";
import gtTypeValidationService from './gtTypeValidation.svc';

let gttypevalidation = angular.module( 'gttypevalidation', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.gttype.gttypevalidation', {
                "url":'/validation',
                "template": '<gttypevalidation></gttypevalidation>'
            } );
    } )
    .directive( 'gttypevalidation', gtTypeValidationComponent )
    .factory( 'gtTypeValidationService', gtTypeValidationService.factory );
export default gttypevalidation;