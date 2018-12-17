// LINT_TAG DA4DB81D063A06790B4F8C92B043448F6347B97D5E5B11EEA9E2DB8097651416
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import nonTraceableResultComponent from './nonTraceableResult.component';
import nonTraceableResultService from './nonTraceableResult.svc';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';

let RINonTraceableResult = angular.module('RINonTraceableResult', [
	'ui.router','dx','ngSanitize','app.common', 'grid',
    infoDrilldownForm.name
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