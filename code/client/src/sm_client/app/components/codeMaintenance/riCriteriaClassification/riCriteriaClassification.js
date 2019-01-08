// LINT_TAG 3D089BAE0D80776734D68B0B2406D77E02F3FDA7AB5F6904A7F02492F853C989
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