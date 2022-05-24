'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import partGroupToCommonListComponent from './partGroupToCommonList.component';
import partGroupToCommonListService from './partGroupToCommonList.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';

let partGroupToCommonList = angular.module( 'partgrouptocommonlist', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'ui.sortable'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.partgrouptocommonrelation.partgrouptocommonlist', {
                "url":      '/partgrouptocommonlist',
                "template": '<partgrouptocommonlist></partgrouptocommonlist>'
            } );
    } )
    .directive( 'partgrouptocommonlist', partGroupToCommonListComponent )
    .factory( 'partGroupToCommonListService', partGroupToCommonListService.factory );

export default partGroupToCommonList;