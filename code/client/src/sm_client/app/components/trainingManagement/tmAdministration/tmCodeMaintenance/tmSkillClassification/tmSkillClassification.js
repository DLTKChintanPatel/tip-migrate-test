// LINT_TAG 1EB4F9C01BE11F2F09F66B125647F079B8C44BD000AE7A91D28AA0ECFEC42E20
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import tmSkillClassificationComponent from './tmSkillClassification.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import tmSkillClassificationService from './tmSkillClassification.svc';
import tmSkillClassificationQuery from './tmSkillClassificationQuery/tmSkillClassificationQuery';
import tmSkillClassificationList from './tmSkillClassificationList/tmSkillClassificationList';
import tmSkillClassificationFormView from './tmSkillClassificationFormView/tmSkillClassificationFormView';
import tmSkillClassificationDomain from './tmSkillClassification.domain';

import 'angular-ui-sortable';

let tmSkillClassification = angular.module('tmskillclassification', [
    'ui.router',
    'ui.bootstrap',
    tmSkillClassificationQuery.name,
    tmSkillClassificationList.name,
    tmSkillClassificationFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider 
            .state('app.trainingmanagement.tmskillclassification', {
                abstract: false,
                url: '/tmskillclassification',
                params: {
                    accessType: null,
                },
                template: '<tmskillclassification></tmskillclassification>'
            });
    })
.directive('tmskillclassification', tmSkillClassificationComponent)
.factory('tmskillclassificationdomain', tmSkillClassificationDomain.factory)
.factory('tmskillclassificationservice', tmSkillClassificationService.factory)
export default tmSkillClassification;