// LINT_TAG 2EEAA4736996BC1B17B7493ACA4AE128BE6B8C0447958539435C37315EF9358B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import riPriorityByPartNumberQueryComponent from './riPriorityByPartNumberQuery.component';
import riPriorityByPartNumberQueryService from './riPriorityByPartNumberQuery.svc';
import partNumberFindForm from '../../../../common/partNumberFindForm/partNumberFindForm';

let riPriorityByPartNumberQuery = angular.module('riPriorityByPartNumberQuery', [
    'ui.router','dx','ngSanitize','app.common',
    partNumberFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riprioritybypartnumber.riprioritybypartnumberquery', {
                url: '/riprioritybypartnumberquery',
                template: '<riprioritybypartnumberquery></riprioritybypartnumberquery>'
            });
    })
.directive('riprioritybypartnumberquery', riPriorityByPartNumberQueryComponent)
.factory('riPriorityByPartNumberQueryService', riPriorityByPartNumberQueryService.factory);

export default riPriorityByPartNumberQuery;