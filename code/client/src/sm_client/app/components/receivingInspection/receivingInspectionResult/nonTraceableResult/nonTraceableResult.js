// LINT_TAG 7C383CC1A488D2479A2DF9F5AD67180D3F8C6D471ADCA9244C7599D83C807EE6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import nonTraceableResultComponent from './nonTraceableResult.component';
import nonTraceableResultService from './nonTraceableResult.svc';

let RINonTraceableResult = angular.module('RINonTraceableResult', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.receivinginspection.nontraceableresult', {
                url: '/nontraceableresult',
                template: '<nontraceableresult></nontraceableresult>'
            });
    })
.directive('nontraceableresult', nonTraceableResultComponent)
.factory('nonTraceableResultService', nonTraceableResultService.factory);

export default RINonTraceableResult;