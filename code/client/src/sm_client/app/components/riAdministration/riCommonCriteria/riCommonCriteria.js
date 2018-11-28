// LINT_TAG 2F0BC091384EE6BD9C8346D4D7A55AA76ABFB6598C2FB1E2FF36BE21AD271D3F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riCommonCriteriaComponent from './riCommonCriteria.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import riCommonCriteriaService from './riCommonCriteria.svc';
import riCommonCriteriaQuery from './riCommonCriteriaQuery/riCommonCriteriaQuery';
import riCommonCriteriaDetail from './riCommonCriteriaDetail/riCommonCriteriaDetail';
// import riCommonCriteriaList from './riCommonCriteriaList/riCommonCriteriaList';
// import riCommonCriteriaUsage from './riCommonCriteriaUsage/riCommonCriteriaUsage';
// import riCommonCriteriaReview from './riCommonCriteriaReview/riCommonCriteriaReview';
import riCommonCriteriaDomain from './riCommonCriteria.domain';

import 'angular-ui-sortable';

let riCommonCriteria = angular.module('app.ricommoncriteria', [
    'ui.router',
    'ui.bootstrap',
    riCommonCriteriaQuery.name,
    riCommonCriteriaDetail.name,
    // riCommonCriteriaList.name,
    // riCommonCriteriaReview.name,
    // riCommonCriteriaUsage.name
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