// LINT_TAG A86E5AA5F7BBCB6337A71628714FB87C860E7A3E75FF57A7ABCA181814193B86
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riPartGroupQueryComponent from './riPartGroupQuery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import riPartGroupQueryService from './riPartGroupQuery.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';

let ripartgroupquery = angular.module('ripartgroupquery', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ripartgrouptocommonrelation.ripartgroupquery', {
                url: '/ripartgroupquery',
                template: '<ripartgroupquery></ripartgroupquery>'
            });
    })
.directive('ripartgroupquery', riPartGroupQueryComponent)
.factory('riPartGroupQueryService', riPartGroupQueryService.factory);

export default ripartgroupquery;
