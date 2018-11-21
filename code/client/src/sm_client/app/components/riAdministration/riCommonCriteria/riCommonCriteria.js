// LINT_TAG 6C0104C793AB86D19FF6B113E765289C90EAF48F5E3937CC1F3F0C69D869B5B7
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
//import riCommonCriteriaQuery from './riCommonCriteriaQuery/riCommonCriteriaQuery';
// import riCommonCriteriaDetail from './riCommonCriteriaDetail/riCommonCriteriaDetail';
///import riCommonCriteriaList from './riCommonCriteriaList/riCommonCriteriaList';
// import riCommonCriteriaUsage from './riCommonCriteriaUsage/riCommonCriteriaUsage';
import riCommonCriteriaDomain from './riCommonCriteria.domain';
// import operationFindForm from '../../common/operationFindForm/operationFindForm';
// import processCodeFindForm from '../../common/processCodeFindForm/processCodeFindForm';
// import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
// import CustomerFindForm from '../../common/customerFindForm/customerFindForm';

import 'angular-ui-sortable';

let riCommonCriteria = angular.module('app.ricommoncriteria', [
    'ui.router',
    'ui.bootstrap',
    // 'operationfindform','processcodefindform',
    // 'partnumberfindform','customerfindform',
    //riCommonCriteriaQuery.name,
    // riCommonCriteriaDetail.name,
    //riCommonCriteriaList.name,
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