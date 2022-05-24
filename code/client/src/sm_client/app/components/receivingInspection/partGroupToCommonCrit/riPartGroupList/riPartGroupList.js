// LINT_TAG C339D967D0C4E1D3FDB8E2BCF5B2C6D5F5B74354F8F802D3CF159D7E0EAE64D3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riPartGroupListComponent from './riPartGroupList.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import riPartGroupListService from './riPartGroupList.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';

let ripartgrouplist = angular.module('ripartgrouplist', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ripartgrouptocommonrelation.ripartgrouplist', {
                url: '/ripartgrouplist',
                template: '<ripartgrouplist></ripartgrouplist>'
            });
    })
.directive('ripartgrouplist', riPartGroupListComponent)
.factory('riPartGroupListService', riPartGroupListService.factory);

export default ripartgrouplist;
