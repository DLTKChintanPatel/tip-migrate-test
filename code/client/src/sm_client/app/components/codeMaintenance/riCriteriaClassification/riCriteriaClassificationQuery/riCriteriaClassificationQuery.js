// LINT_TAG 5F5C23CC542DAD4624E06F7DBB6D2F21694D76F7D1AB27F91B219054B9347591
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import riCriteriaClassificationQueryComponent from './riCriteriaClassificationQuery.component';
import riCriteriaClassificationQueryService from './riCriteriaClassificationQuery.svc';

let riCriteriaClassificationQuery = angular.module('riCriteriaClassificationQuery', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.ricriteriaclassification.ricriteriaclassificationquery', {
                url: '/ricriteriaclassificationquery',
                template: '<ricriteriaclassificationquery></ricriteriaclassificationquery>'
            });
    })
.directive('ricriteriaclassificationquery', riCriteriaClassificationQueryComponent)
.factory('riCriteriaClassificationQueryService', riCriteriaClassificationQueryService.factory);

export default riCriteriaClassificationQuery;