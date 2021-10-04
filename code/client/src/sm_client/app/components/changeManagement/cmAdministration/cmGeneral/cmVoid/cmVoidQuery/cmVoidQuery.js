// LINT_TAG EEF5258A4E24357D04E62CEB9728EBABE13A978B771A5D3258F46B7F6AB8868B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import CmVoidQueryComponent from './cmVoidQuery.component';
import CmVoidQueryService from './cmVoidQuery.svc';

let cmvoidquery = angular.module( 'cmvoidquery', [
    'ui.router', 'ui.bootstrap', 'ngSanitize', 'app.common'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.cmvoid.cmvoidquery', {
                "url":      '/cmvoidquery',
                "template": '<cmvoidquery></cmvoidquery>'
            } );
    } )
    .directive( 'cmvoidquery', CmVoidQueryComponent )
    .factory( 'cmVoidQueryService', CmVoidQueryService.factory );
export default cmvoidquery;