// LINT_TAG 9E3F7B04F1B7309F79BB4BCC45EA531C24E73CA39C8D515DDFFD09C6A2076EC1
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riCriteriaClassificationComponent from './riCriteriaClassification.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import 'angular-ui-sortable';
import riCriteriaClassificationQuery from './riCriteriaClassificationQuery/riCriteriaClassificationQuery';
import riCriteriaClassificationList from './riCriteriaClassificationList/riCriteriaClassificationList';
import riCriteriaClassificationFormView from './riCriteriaClassificationFormView/riCriteriaClassificationFormView';
import riCriteriaClassificationService from './riCriteriaClassification.svc';
import riCriteriaClassificationDomain from './riCriteriaClassification.domain';

let riCriteriaClassification = angular.module('riCriteriaClassification', [
    'ui.router',
    'ui.bootstrap',
    riCriteriaClassificationQuery.name,
    riCriteriaClassificationList.name,
    riCriteriaClassificationFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.ricriteriaclassification', {
                abstract: true,
                url: '/ricriteriaclassification',
                template: '<ricriteriaclassification></ricriteriaclassification>'
            });
    })
.directive('ricriteriaclassification', riCriteriaClassificationComponent)
.factory('riCriteriaClassificationDomain', riCriteriaClassificationDomain.factory)
.factory('riCriteriaClassificationService', riCriteriaClassificationService.factory)

export default riCriteriaClassification;