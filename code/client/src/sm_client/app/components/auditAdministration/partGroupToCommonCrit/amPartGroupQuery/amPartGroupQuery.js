// LINT_TAG BBC32CF200EF7358C24C2A1282C6A9EB8D5CE9053F3C1212204149C0912BA3CC
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amPartGroupQueryComponent from './amPartGroupQuery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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
