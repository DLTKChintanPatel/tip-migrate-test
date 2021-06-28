// LINT_TAG F712E8ED37F1BFD38F16D63439C7989C297C880634CFA719D5C9FC2B9ECBAAA1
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