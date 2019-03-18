// LINT_TAG 299C9DF2396D13BB70F275C75E09A44782DD451F77B330E50806F22F44B7E4C4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import specificInstructionQueryComponent from './specificInstructionQuery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import specificInstructionQueryService from './specificInstructionQuery.svc'

let specificInstructionQuery = angular.module('specificinstructionquery', [
    'ui.router','dx','ngSanitize','ui.sortable'
])
.config(($stateProvider, $urlRouterProvider)=>{
    $urlRouterProvider.otherwise('/');

    $stateProvider
        .state('app.codemaintenance.specificinstruction.specificinstructionquery', {
            url: '/specificinstructionquery',
            template: '<specificinstructionquery></specificinstructionquery>',
            params: {
                operationCode : null,   //Used on create of new NC
            },
        });
})
.directive('specificinstructionquery', specificInstructionQueryComponent)
.factory('specificInstructionQueryService', specificInstructionQueryService.factory);

export default specificInstructionQuery;
