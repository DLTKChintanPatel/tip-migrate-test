// LINT_TAG F6EC8002BB04FDB77F1D08B473F905B0AD4252FA99F7EC61CC4BFFE9DB9D26B6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import sourceCodeQueryComponent from './sourceCodeQuery.component';
import sourceCodeQueryService from './sourceCodeQuery.svc';

let sourceCodeQuery = angular.module('sourceCodeQuery', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.sourcecode.sourcecodequery', {
                url: '/sourcecodequery',
                template: '<sourcecodequery></sourcecodequery>'
            });
    })
.directive('sourcecodequery', sourceCodeQueryComponent)
.factory('sourceCodeQueryService', sourceCodeQueryService.factory);

export default sourceCodeQuery;