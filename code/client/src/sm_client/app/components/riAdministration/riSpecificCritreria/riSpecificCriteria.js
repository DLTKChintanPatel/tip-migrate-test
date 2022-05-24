// LINT_TAG 5731BDA14642EF5CF30C54107FAB39F728FD6B634EDD0B99884FFF2C04CBC56
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riSpecificCriteriaComponent from './riSpecificCriteria.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
// import riSpecificCriteriaService from './riSpecificCriteria.svc';
import riSpecificCriteriaQuery from './riSpecificCriteriaQuery/riSpecificCriteriaQuery';
import riSpecificCriteriaDetails from './riSpecificCriteriaDetails/riSpecificCriteriaDetails';
import riSpecificCriteriaReview from './riSpecificCriteriaReview/riSpecificCriteriaReview';
import riSpecificCriteriaList from './riSpecificCriteriaList/riSpecificCriteriaList';
import riSpecificCriteriaUsage from './riSpecificCriteriaUsage/riSpecificCriteriaUsage';
import riSpecificCriteriaDomain from './riSpecificCriteria.domain';
import supplierCodeFindForm from '../../common/supplierFindForm/supplierFindForm';
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import CustomerFindForm from '../../common/customerFindForm/customerFindForm';
import skillLevelFindForm from '../../common/skillLevelFindForm/skillLevelFindForm';
import manufacturerFindForm from '../../common/manufacturerFindForm/manufacturerFindForm';

import 'angular-ui-sortable';

let riSpecificCriteria = angular.module('app.rispecificcriteria', [
    'ui.router',
    'ui.bootstrap',
    'partnumberfindform', 'customerfindform', 'skilllevelfindform',
    riSpecificCriteriaQuery.name,
    riSpecificCriteriaDetails.name,
    riSpecificCriteriaReview.name,
    riSpecificCriteriaList.name,
    riSpecificCriteriaUsage.name,
    supplierCodeFindForm.name,
    manufacturerFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rispecificcriteria', {
                "abstract": true,
                "url":      '/rispecificcriteria',
                "template": '<rispecificcriteria></rispecificcriteria>'
            });
    })
    .directive('rispecificcriteria', riSpecificCriteriaComponent)
    .factory('rispecificcriteriadomain', riSpecificCriteriaDomain.factory);
// .factory('rispecificcriteriaservice', riSpecificCriteriaService.factory);
export default riSpecificCriteria;