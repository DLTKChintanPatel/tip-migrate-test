// LINT_TAG FB1F3D682923DFD84F7311714651DB8AAE7FB3C114E0E973D412E79059A73F1A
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