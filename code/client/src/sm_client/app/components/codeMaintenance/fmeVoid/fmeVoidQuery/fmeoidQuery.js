// LINT_TAG C1B80B8AE1825EC05167777B8A01884A2B08E03634102B1065387D49292E30D0
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import FMEVoidQueryComponent from './fmeVoidQuery.component';
import FMEVoidQueryService from './fmeVoidQuery.svc';

let fmevoidquery = angular.module( 'fmevoidquery', [
    'ui.router', 'ui.bootstrap', 'ngSanitize', 'app.common'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.fmevoid.fmevoidquery', {
                "url":      '/fmevoidquery',
                "template": '<fmevoidquery></fmevoidquery>'
            } );
    } )
    .directive( 'fmevoidquery', FMEVoidQueryComponent )
    .factory( 'fmeVoidQueryService', FMEVoidQueryService.factory );
export default fmevoidquery;