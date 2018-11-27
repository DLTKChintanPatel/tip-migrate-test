// LINT_TAG DFC10E6BC11E71B5D18358BF02B3A2254F31BCA78F4FA5C0C18CCA72B3967C90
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
