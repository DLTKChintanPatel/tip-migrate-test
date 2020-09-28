// LINT_TAG 316BADDBA2666BB9CF10A92E88957401BD06069A56EC74C529196EDBD154E761
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import APQVoidQueryComponent from './apqVoidQuery.component';
import APQVoidQueryService from './apqVoidQuery.svc';

let apqvoidquery = angular.module( 'apqvoidquery', [
    'ui.router', 'ui.bootstrap', 'ngSanitize', 'app.common'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.apqvoid.apqvoidquery', {
                "url":      '/apqvoidquery',
                "template": '<apqvoidquery></apqvoidquery>'
            } );
    } )
    .directive( 'apqvoidquery', APQVoidQueryComponent )
    .factory( 'apqVoidQueryService', APQVoidQueryService.factory );
export default apqvoidquery;