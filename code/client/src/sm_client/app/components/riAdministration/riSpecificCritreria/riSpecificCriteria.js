// LINT_TAG 64EB09DA4C5AC3856263ED43EB682AF8B8A32FE7F871CBB96EDDD3033088D435
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riSpecificCriteriaComponent from './riSpecificCriteria.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
// import riSpecificCriteriaService from './riSpecificCriteria.svc';
import riSpecificCriteriaQuery from './riSpecificCriteriaQuery/riSpecificCriteriaQuery';
import riSpecificCriteriaDetails from './riSpecificCriteriaDetails/riSpecificCriteriaDetails';
import riSpecificCriteriaList from './riSpecificCriteriaList/riSpecificCriteriaList';
// import riSpecificCriteriaReview from './riSpecificCriteriaReview/riSpecificCriteriaReview';
// import riSpecificCriteriaUsage from './riSpecificCriteriaUsage/riSpecificCriteriaUsage';
import riSpecificCriteriaDomain from './riSpecificCriteria.domain';
import operationFindForm from '../../common/operationFindForm/operationFindForm';
import processCodeFindForm from '../../common/processCodeFindForm/processCodeFindForm';
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import CustomerFindForm from '../../common/customerFindForm/customerFindForm';

import 'angular-ui-sortable';

let riSpecificCriteria = angular.module('app.rispecificcriteria', [
    'ui.router',
    'ui.bootstrap',
    'operationfindform','processcodefindform',
    'partnumberfindform','customerfindform',
    riSpecificCriteriaQuery.name,
    riSpecificCriteriaDetails.name,
    riSpecificCriteriaList.name,
    // riSpecificCriteriaReview.name,
    // riSpecificCriteriaUsage.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rispecificcriteria', {
                abstract: true,
                url: '/rispecificcriteria',
                template: '<rispecificcriteria></rispecificcriteria>'
            });
    })
.directive('rispecificcriteria', riSpecificCriteriaComponent)
.factory('rispecificcriteriadomain', riSpecificCriteriaDomain.factory)
// .factory('rispecificcriteriaservice', riSpecificCriteriaService.factory);
export default riSpecificCriteria;