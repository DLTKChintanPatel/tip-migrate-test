// LINT_TAG EAD26543C34B1F5B60BF838E3D99D8F6361CFCC0FC9916EACBF8EC666E97C8BC
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import traceableResultComponent from './traceableResult.component';
import traceableResultService from './traceableResult.svc';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';

let RITraceableResult = angular.module('RITraceableResult', [
    'ui.router','dx','ngSanitize','app.common', 'grid',
    infoDrilldownForm.name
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