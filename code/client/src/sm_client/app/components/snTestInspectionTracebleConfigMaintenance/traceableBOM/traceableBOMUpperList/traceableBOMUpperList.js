// LINT_TAG FFCF0881894AB7E479B27999592403768B0FE2C05563EA1D4859E9E42C8E7925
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
