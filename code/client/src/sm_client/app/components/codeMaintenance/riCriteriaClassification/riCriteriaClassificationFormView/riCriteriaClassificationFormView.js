// LINT_TAG AC357BCE766E6A046D8060FB17C5A43184437C34AE0B318D974A7CB706FABA17
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import riCriteriaClassificationFormViewComponent from './riCriteriaClassificationFormView.component';
import riCriteriaClassificationFormViewService from './riCriteriaClassificationFormView.svc';

let riCriteriaClassificationFormView = angular.module('riCriteriaClassificationFormView', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.ricriteriaclassification.ricriteriaclassificationformview', {
                url: '/ricriteriaclassificationformview',
                template: '<ricriteriaclassificationformview></ricriteriaclassificationformview>'
            });
    })
.directive('ricriteriaclassificationformview', riCriteriaClassificationFormViewComponent)
.factory('riCriteriaClassificationFormViewService', riCriteriaClassificationFormViewService.factory);

export default riCriteriaClassificationFormView;