// LINT_TAG D6DACF394F848321E038F47D81E0EB5255038A98EF7BC6633296E730881EE1A8
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import traceableResultComponent from './traceableResult.component';
import traceableResultService from './traceableResult.svc';

let RITraceableResult = angular.module('RITraceableResult', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.receivinginspection.traceableresult', {
                url: '/traceableresult',
                template: '<traceableresult></traceableresult>'
            });
    })
.directive('traceableresult', traceableResultComponent)
.factory('traceableResultService', traceableResultService.factory);

export default RITraceableResult;