// LINT_TAG 316BADDBA2666BB9CF10A92E88957401BD06069A56EC74C529196EDBD154E761
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import RSKVoidQueryComponent from './rskVoidQuery.component';
import RSKVoidQueryService from './rskVoidQuery.svc';

let rskvoidquery = angular.module( 'rskvoidquery', [
    'ui.router', 'ui.bootstrap', 'ngSanitize', 'app.common'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.rskvoid.rskvoidquery', {
                "url":      '/rskvoidquery',
                "template": '<rskvoidquery></rskvoidquery>'
            } );
    } )
    .directive( 'rskvoidquery', RSKVoidQueryComponent )
    .factory( 'rskVoidQueryService', RSKVoidQueryService.factory );
export default rskvoidquery;