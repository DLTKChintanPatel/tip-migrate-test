// LINT_TAG 12ED2AE35838721EEEBD2E1681092CB781D1B42C92ACF57F4331C24314069DF1
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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