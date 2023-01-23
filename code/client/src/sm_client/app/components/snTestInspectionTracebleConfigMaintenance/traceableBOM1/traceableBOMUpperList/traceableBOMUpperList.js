// LINT_TAG B29B2CA6CBCDFA89673751716BC115C6B3B975B28E8A4F3D96D9CFC17433DADE
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import TraceableBOMUpperListComponent from './traceableBOMUpperList.component';
import TraceableBOMUpperListService from './traceableBOMUpperList.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';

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
