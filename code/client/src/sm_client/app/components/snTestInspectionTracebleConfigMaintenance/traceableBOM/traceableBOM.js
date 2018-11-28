// LINT_TAG 9B2C0332F7D6E52AA6B46A225E34413ACE4CB9619404C4B79781943F589D103A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import TraceableBOMComponent from './traceableBOM.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import TraceableBOMDomain from './traceableBOM.domain';
import TraceableBOMService from './traceableBOM.svc';
import TraceableBOMQuery from './traceableBOMQuery/TraceableBOMQuery';
import TraceableBOMUpperList from './traceableBOMUpperList/TraceableBOMUpperList';
import TraceableBOMLowerRel from './traceableBOMLowerRel/TraceableBOMLowerRel';

let TraceableBOMModule = angular.module('app.traceablebom', [
    'ui.router', 'ui.bootstrap',
    TraceableBOMQuery.name,
    TraceableBOMUpperList.name,
    TraceableBOMLowerRel.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.traceablebom', {
                abstract: true,
                url: '/traceablebom',
                template: '<traceablebom></traceablebom>'
            });
    })
    .directive('traceablebom', TraceableBOMComponent)
    .factory('traceablebomdomain', TraceableBOMDomain.factory)
    .factory('traceableBOMService', TraceableBOMService.factory);

export default TraceableBOMModule;
