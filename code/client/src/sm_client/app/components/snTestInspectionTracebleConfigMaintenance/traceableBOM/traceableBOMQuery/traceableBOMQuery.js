// LINT_TAG 912543C8E6A3FB45B3706DD3FC56B58DA223A6A3CA5125B64716D2FE995A8AD6
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import traceableBOMQueryComponent from './traceableBOMQuery.component';
import TraceableBOMQueryService from './traceableBOMQuery.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';

let traceableBOMQueryModule = angular.module('app.traceablebom.traceablebomquery', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.traceablebom.traceablebomquery', {
                url: '/traceablebomquery',
                template: '<traceablebomquery></traceablebomquery>',
                params: {
                    accessType : null, 
                }
            });
    })
    .directive('traceablebomquery', traceableBOMQueryComponent)
    .factory('traceableBOMQueryService', TraceableBOMQueryService.factory);

export default traceableBOMQueryModule;
