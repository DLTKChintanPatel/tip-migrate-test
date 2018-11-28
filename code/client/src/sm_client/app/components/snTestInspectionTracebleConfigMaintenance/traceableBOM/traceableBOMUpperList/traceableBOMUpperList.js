// LINT_TAG 186C1C7F7FC246EE98238C97A5D8A31D6459E02F4B4509CED747B2D003DFF215
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import TraceableBOMUpperListComponent from './traceableBOMUpperList.component';
import TraceableBOMUpperListService from './traceableBOMUpperList.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

let TraceableBOMUpperListModule = angular.module('app.traceablebom.traceablebomupperlist', [
	'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.traceablebom.traceablebomupperlist', {
                url: '/traceablebomupperlist',
                template: '<traceablebomupperlist></traceablebomupperlist>'
            });
    })
    .directive('traceablebomupperlist', TraceableBOMUpperListComponent)
    .factory('traceableBOMUpperListService', TraceableBOMUpperListService.factory);

export default TraceableBOMUpperListModule;
