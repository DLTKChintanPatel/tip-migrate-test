// LINT_TAG 7ED3E897389DD8EF13827D348C8CD8863A5E2703CBD646E7A6617A28EAD71282
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import machineCodeQueryComponent from './machineCodeQuery.component';
import machineCodeQueryService from './machineCodeQuery.svc';

let machineCodeQuery = angular.module('machineCodeQuery', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.machinecode.machinecodequery', {
                url: '/machinecodequery',
                template: '<machinecodequery></machinecodequery>'
            });
    })
.directive('machinecodequery', machineCodeQueryComponent)
.factory('machineCodeQueryService', machineCodeQueryService.factory);

export default machineCodeQuery;