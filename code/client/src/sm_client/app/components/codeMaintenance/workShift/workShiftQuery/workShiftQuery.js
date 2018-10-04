// LINT_TAG 47281F2AF73320D05C4B5A5FF46B1E336860F0F30B2C127BF239796259CCFD9F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import workShiftQueryComponent from './workShiftQuery.component';
import workShiftQueryService from './workShiftQuery.svc';

let workShiftQuery = angular.module('workShiftQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.workshift.workshiftquery', {
                url: '/workshiftquery',
                template: '<workshiftquery></workshiftquery>'
            });
    })
.directive('workshiftquery', workShiftQueryComponent)
.factory('workShiftQueryService', workShiftQueryService.factory);

export default workShiftQuery;