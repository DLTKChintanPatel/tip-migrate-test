// LINT_TAG 981212C79AA89A83ED6534E5A9B9522CD9E0B98CA6F1F465D5BAAB44F4BE5D40
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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