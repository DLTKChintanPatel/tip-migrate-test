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
            template: '<specificinstructionquery></specificinstructionquery>'
        });
})
.directive('specificinstructionquery', specificInstructionQueryComponent)
.factory('specificInstructionQueryService', specificInstructionQueryService.factory);

export default specificInstructionQuery;
