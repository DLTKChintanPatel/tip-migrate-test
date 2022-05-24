'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import riSpecificCriteriaListComponent from './riSpecificCriteriaList.component';
import riSpecificCriteriaListService from './riSpecificCriteriaList.svc';

let riSpecificCriteriaList = angular.module('riSpecificCriteriaList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rispecificcriteria.rispecificcriterialist', {
                url: '/rispecificcriterialist',
                template: '<rispecificcriterialist></rispecificcriterialist>',
            });
    })
.directive('rispecificcriterialist', riSpecificCriteriaListComponent)
.factory('riSpecificCriteriaListService', riSpecificCriteriaListService.factory);

export default riSpecificCriteriaList;