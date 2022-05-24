// LINT_TAG BC0011709BBA3CFE9723C68C6348DA664C6B6E33BF7CEDC417722C20EE65A27C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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