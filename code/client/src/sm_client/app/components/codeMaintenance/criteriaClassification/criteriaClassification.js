// LINT_TAG D14A8C24BE74C4C3045D2F3926E40203B4A2C7F74F706FC605D873EAF4913DE0
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import criteriaClassificationComponent from './criteriaClassification.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import criteriaClassificationQuery from './criteriaClassificationQuery/criteriaClassificationQuery';
import criteriaClassificationList from './criteriaClassificationList/criteriaClassificationList';
import criteriaClassificationFormView from './criteriaClassificationFormView/criteriaClassificationFormView';
import criteriaClassificationService from './criteriaClassification.svc';
import criteriaClassificationDomain from './criteriaClassification.domain';

import 'angular-ui-sortable';

let criteriaClassification = angular.module('criteriaClassification', [
    'ui.router',
    'ui.bootstrap',
    criteriaClassificationQuery.name,
    criteriaClassificationList.name,
    criteriaClassificationFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.criteriaclassification', {
                abstract: true,
                url: '/criteriaclassification',
                template: '<criteriaclassification></criteriaclassification>'
            });
    })
.directive('criteriaclassification', criteriaClassificationComponent)
.factory('criteriaClassificationDomain', criteriaClassificationDomain.factory)
.factory('criteriaClassificationService', criteriaClassificationService.factory)
export default criteriaClassification;