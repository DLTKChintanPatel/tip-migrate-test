// LINT_TAG 8125FF1AF9745A4BAA29E8025E667BEB5BEAC6F1859DD67C83C90E6186B19726
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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