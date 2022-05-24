// LINT_TAG 7ADAA87E50B0CE9EF52C70C6FAD50F0135C224F4B491B2E4E65CD3932ABBE7D5
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amPartGroupQueryComponent from './amPartGroupQuery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import amPartGroupQueryService from './amPartGroupQuery.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';

let ampartgroupquery = angular.module('ampartgroupquery', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ampartgrouptocommonrelation.ampartgroupquery', {
                url: '/ampartgroupquery',
                template: '<ampartgroupquery></ampartgroupquery>'
            });
    })
.directive('ampartgroupquery', amPartGroupQueryComponent)
.factory('amPartGroupQueryService', amPartGroupQueryService.factory);

export default ampartgroupquery;
