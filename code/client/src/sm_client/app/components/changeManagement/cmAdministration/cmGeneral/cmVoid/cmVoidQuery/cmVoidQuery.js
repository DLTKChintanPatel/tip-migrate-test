// LINT_TAG F0E567E817552DA22911720640D6F1812F178ACA38CED6423FE9415D496F37ED
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import CmVoidQueryComponent from './cmVoidQuery.component';
import CmVoidQueryService from './cmVoidQuery.svc';

let cmVoidQuery = angular.module( 'cmvoidquery', [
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
export default cmVoidQuery;
