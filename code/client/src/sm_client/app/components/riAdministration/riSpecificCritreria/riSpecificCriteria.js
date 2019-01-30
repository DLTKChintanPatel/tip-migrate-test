// LINT_TAG 3CA6CAB8A8053C10F3B3674389170718D5BCC9BBBA7AA8BF6A1CB5E438B23948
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
import riSpecificCriteriaUsage from './riSpecificCriteriaUsage/riSpecificCriteriaUsage';
import riSpecificCriteriaDomain from './riSpecificCriteria.domain';
import supplierCodeFindForm from '../../common/supplierFindForm/supplierFindForm';
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import CustomerFindForm from '../../common/customerFindForm/customerFindForm';

import 'angular-ui-sortable';

let riSpecificCriteria = angular.module('app.rispecificcriteria', [
    'ui.router',
    'ui.bootstrap',
    'partnumberfindform','customerfindform',
    riSpecificCriteriaQuery.name,
    riSpecificCriteriaDetails.name,
    riSpecificCriteriaList.name,
    riSpecificCriteriaUsage.name,
    supplierCodeFindForm.name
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