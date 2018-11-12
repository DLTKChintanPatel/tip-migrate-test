// LINT_TAG 15BF14D3888BC8F56558747A0E1090F40CE9B2CD9C7D6F0C831AC584ED82965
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
