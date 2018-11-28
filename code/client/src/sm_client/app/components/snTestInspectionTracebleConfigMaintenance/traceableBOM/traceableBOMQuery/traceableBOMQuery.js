// LINT_TAG 2BD68B28A92409B700C88ECDFAA804AA44C28A9037A0ADB8D298840259E9BF46
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import traceableBOMQueryComponent from './traceableBOMQuery.component';
import TraceableBOMQueryService from './traceableBOMQuery.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

let traceableBOMQueryModule = angular.module('app.traceablebom.traceablebomquery', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.traceablebom.traceablebomquery', {
                url: '/traceablebomquery',
                template: '<traceablebomquery></traceablebomquery>'
            });
    })
    .directive('traceablebomquery', traceableBOMQueryComponent)
    .factory('traceableBOMQueryService', TraceableBOMQueryService.factory);

export default traceableBOMQueryModule;
