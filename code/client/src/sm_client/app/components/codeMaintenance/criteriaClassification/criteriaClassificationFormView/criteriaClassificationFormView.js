// LINT_TAG 785266F34704A833F0E63A0F3A197E97150F9B638D7A7DEE744B7A9BCDB6EE6F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import criteriaClassificationFormViewComponent from './criteriaClassificationFormView.component';
import criteriaClassificationFormViewService from './criteriaClassificationFormView.svc';

let criteriaClassificationFormView = angular.module('criteriaClassificationFormView', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.criteriaclassification.criteriaclassificationformview', {
                url: '/criteriaclassificationformview',
                template: '<criteriaclassificationformview></criteriaclassificationformview>'
            });
    })
.directive('criteriaclassificationformview', criteriaClassificationFormViewComponent)
.factory('criteriaClassificationFormViewService', criteriaClassificationFormViewService.factory);

export default criteriaClassificationFormView;