// LINT_TAG 7E3DA75B27F89AFD4CA167884B033CB4A8B08389DBEE14DC7382C118BCF2AFB9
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