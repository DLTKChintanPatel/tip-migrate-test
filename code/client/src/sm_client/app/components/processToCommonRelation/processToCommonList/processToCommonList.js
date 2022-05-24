'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import processToCommonListComponent from './processToCommonList.component';
import processToCommonListService from './processToCommonList.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';

let processToCommonList = angular.module( 'processtocommonlist', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'ui.sortable'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.processtocommonrelation.processtocommonlist', {
                "url":      '/processtocommonlist',
                "template": '<processtocommonlist></processtocommonlist>'
            } );
    } )
    .directive( 'processtocommonlist', processToCommonListComponent )
    .factory( 'processToCommonListService', processToCommonListService.factory );

export default processToCommonList;