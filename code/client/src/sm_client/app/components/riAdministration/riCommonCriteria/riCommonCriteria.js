// LINT_TAG F81EB885C7A49A0DD1C4383C5D9E560D14467356CA029119F83541BD816AC559
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riCommonCriteriaComponent from './riCommonCriteria.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import riCommonCriteriaService from './riCommonCriteria.svc';
import riCommonCriteriaQuery from './riCommonCriteriaQuery/riCommonCriteriaQuery';
import riCommonCriteriaDetail from './riCommonCriteriaDetail/riCommonCriteriaDetail';
import riCommonCriteriaList from './riCommonCriteriaList/riCommonCriteriaList';
import riCommonCriteriaUsage from './riCommonCriteriaUsage/riCommonCriteriaUsage';
import riCommonCriteriaReview from './riCommonCriteriaReview/riCommonCriteriaReview';
import riCommonCriteriaDomain from './riCommonCriteria.domain';

import 'angular-ui-sortable';

let riCommonCriteria = angular.module('app.ricommoncriteria', [
    'ui.router',
    'ui.bootstrap',
    riCommonCriteriaQuery.name,
    riCommonCriteriaDetail.name,
    riCommonCriteriaList.name,
    riCommonCriteriaReview.name,
    riCommonCriteriaUsage.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ricommoncriteria', {
                abstract: true,
                url: '/ricommoncriteria',
                template: '<ricommoncriteria></ricommoncriteria>'
            });
    })
.directive('ricommoncriteria', riCommonCriteriaComponent)
.factory('ricommoncriteriadomain', riCommonCriteriaDomain.factory)
.factory('ricommoncriteriaservice', riCommonCriteriaService.factory);
export default riCommonCriteria;