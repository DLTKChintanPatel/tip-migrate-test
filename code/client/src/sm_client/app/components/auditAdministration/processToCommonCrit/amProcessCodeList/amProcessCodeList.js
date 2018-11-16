// LINT_TAG 6298E9CDFA2730BC9670F0468A84660BFF3EE56AB3FA88B0BF244D266078F834
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amProcessCodeListComponent from './amProcessCodeList.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import amProcessCodeListService from './amProcessCodeList.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';

let amprocesscodelist = angular.module('amprocesscodelist', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.amprocesstocommonrelation.amprocesscodelist', {
                url: '/amprocesscodelist',
                template: '<amprocesscodelist></amprocesscodelist>'
            });
    })
.directive('amprocesscodelist', amProcessCodeListComponent)
.factory('amProcessCodeListService', amProcessCodeListService.factory);

export default amprocesscodelist;
