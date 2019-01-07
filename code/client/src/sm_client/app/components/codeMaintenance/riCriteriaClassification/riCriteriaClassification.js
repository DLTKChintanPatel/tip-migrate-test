// LINT_TAG B019BEA6DFC60ECF1F6507972A09EA1569FD5AA5E5E38D83D6C238A42B239736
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