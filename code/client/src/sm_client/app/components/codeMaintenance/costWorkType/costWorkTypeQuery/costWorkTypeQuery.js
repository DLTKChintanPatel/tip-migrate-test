// LINT_TAG AD726A7A15A1D216B6D5F667F399EA7887FDE39FC1565E37AA65EF7592E4646B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import costWorkTypeQueryComponent from './costWorkTypeQuery.component';
import costWorkTypeQueryService from './costWorkTypeQuery.svc';

let costWorkTypeQuery = angular.module('costWorkTypeQuery', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.costworktype.costworktypequery', {
                url: '/costworktypequery',
                template: '<costworktypequery></costworktypequery>'
            });
    })
.directive('costworktypequery', costWorkTypeQueryComponent)
.factory('costWorkTypeQueryService', costWorkTypeQueryService.factory);

export default costWorkTypeQuery;