// LINT_TAG 8FBE8F12C59C813D9ECE50611FCF26FB46E85DC09243B4F339692D2A06ECADC5

'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import operationFindForm from '../../common/operationFindForm/operationFindForm';
import processCodeFindForm from '../../common/processCodeFindForm/processCodeFindForm';
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import CustomerFindForm from '../../common/customerFindForm/customerFindForm';
// import specificCriteriaService from './specificCriteria.svc';
// import specificCriteriaQuery from './workInstructionSpecCritQuery/workInstructionSpecCritQuery';
import specificCriteriaDetail from './workInstructionSpecCritDetail/workInstructionSpecCritDetail';
import specificCriteriaList from './workInstructionSpecCritList/workInstructionSpecCritList';
import specificCriteriaReview from './workInstructionSpecCritReview/workInstructionSpecCritReview';
import specificCriteriaUsage from './workInstructionSpecCritUsage/workInstructionSpecCritUsage';
import 'angular-ui-sortable';
// import template from './workInstructionSpecificCriteria.html-modified.js';
import { SpecificCriteria } from './../../codeMaintenance/specificCriteria/specificCriteria.component';
import { SpecificCriteriaService } from './../../codeMaintenance/specificCriteria/specificCriteria.service';
import { SpecificCriteriaDomain } from '../../codeMaintenance/specificCriteria/specificCriteria.domain';
import { SpecificCriteriaReview } from './../../codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.component';
import { SpecificCriteriaList } from './../../codeMaintenance/specificCriteria/specificCriteriaList/specificCriteriaList.component';
import { SpecificCriteriaFormView } from './../../codeMaintenance/specificCriteria/specificCriteriaFormView/specificCriteriaFormView.component';
import { SpecificCriteriaUsage } from './../../codeMaintenance/specificCriteria/specificCriteriaUsage/specificCriteriaUsage.component';

let workInstructionSpecificCriteriaComponent = function() {
    return {
        "template":         '<div></div>',	// Need to add template from SpecificCriteria when migrating to angular
        SpecificCriteria,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let workInstructionSpecificCriteria = angular.module('workInstructionSpecificCriteria', [
    'ui.router',
    'ui.bootstrap',
    SpecificCriteriaReview.name,
    SpecificCriteriaList.name,
    SpecificCriteriaFormView.name,
    SpecificCriteriaUsage.name,
    // specificCriteriaQuery.name,
    'operationfindform', 'processcodefindform',
    'partnumberfindform', 'customerfindform',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workinstructionspecificcriteria', {
                "abstract": true,
                "url":      '/workinstructionspecificcriteria',
                "template": '<workinstructionspecificcriteria></workinstructionspecificcriteria>'
            });
    })
    .directive('workinstructionspecificcriteria', workInstructionSpecificCriteriaComponent)
    .factory('specificcriteriadomain', SpecificCriteriaDomain.factory)
    .factory('specificcriteriaservice', SpecificCriteriaService.factory);

export default workInstructionSpecificCriteria;