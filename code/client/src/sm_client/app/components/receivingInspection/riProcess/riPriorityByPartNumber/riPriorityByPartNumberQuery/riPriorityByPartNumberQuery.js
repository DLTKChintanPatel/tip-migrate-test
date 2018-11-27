// LINT_TAG D5EE8A97EBAD94707E64AE9D801001723C0B8C7078D83B09BAFD39BD86EA4D06
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import riPriorityByPartNumberQueryComponent from './riPriorityByPartNumberQuery.component';
import riPriorityByPartNumberQueryService from './riPriorityByPartNumberQuery.svc';

let riPriorityByPartNumberQuery = angular.module('riPriorityByPartNumberQuery', [
	'ui.router','dx','ngSanitize','app.common'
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