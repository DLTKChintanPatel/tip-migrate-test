// LINT_TAG A4E6FDE279E8ECEDBFED2A8CB21383EC7C493FC23DED2E21CEAE54BE2FA58F6A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import riPriorityByPoLineNumberQueryComponent from './riPriorityByPoLineNumberQuery.component';
import riPriorityByPoLineNumberQueryService from './riPriorityByPoLineNumberQuery.svc';
import poNumberFindForm from '../../../../common/poNumberFindForm/poNumberFindForm';

let riPriorityByPoLineNumberQuery = angular.module('riPriorityByPoLineNumberQuery', [
	'ui.router','dx','ngSanitize','app.common', poNumberFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riprioritybypolinenumber.riprioritybypolinenumberquery', {
                url: '/riprioritybypolinenumberquery',
                template: '<riprioritybypolinenumberquery></riprioritybypolinenumberquery>'
            });
    })
.directive('riprioritybypolinenumberquery', riPriorityByPoLineNumberQueryComponent)
.factory('riPriorityByPoLineNumberQueryService', riPriorityByPoLineNumberQueryService.factory);

export default riPriorityByPoLineNumberQuery;