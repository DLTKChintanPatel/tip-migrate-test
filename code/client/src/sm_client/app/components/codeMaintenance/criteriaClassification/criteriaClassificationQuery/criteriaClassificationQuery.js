// LINT_TAG 760277F56D74A69AAAC8E122389358B56B24D5C906C5CDB049C691041A16F9C8
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import criteriaClassificationQueryComponent from './criteriaClassificationQuery.component';
import criteriaClassificationQueryService from './criteriaClassificationQuery.svc';

let criteriaClassificationQuery = angular.module('criteriaClassificationQuery', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.criteriaclassification.criteriaclassificationquery', {
                url: '/criteriaclassificationquery',
                template: '<criteriaclassificationquery></criteriaclassificationquery>'
            });
    })
.directive('criteriaclassificationquery', criteriaClassificationQueryComponent)
.factory('criteriaClassificationQueryService', criteriaClassificationQueryService.factory);

export default criteriaClassificationQuery;