// LINT_TAG C4EF4E724C317B6E10FAC30390E2EF87C93D1DCAC3584E181D82259EC7AF900E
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
