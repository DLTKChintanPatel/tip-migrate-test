// LINT_TAG 1E8EB34A824422B7B8756B46F1D537F89FB2DF7EE35C9E313FC6108AC4DB9F8B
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