// LINT_TAG 3CA0A69D8245E67FFDF3ED7F98AD9D849BD7271E00BA4CD00EF1A72D311D16D3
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
