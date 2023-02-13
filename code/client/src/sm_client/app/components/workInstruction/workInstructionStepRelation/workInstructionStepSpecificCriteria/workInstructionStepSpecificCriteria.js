// LINT_TAG AA7B078DCA022CCE14C676374858159FC070E810C2FC7221BF89C7B51856DBB7

'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import operationFindForm from '../../../common/operationFindForm/operationFindForm';
import processCodeFindForm from '../../../common/processCodeFindForm/processCodeFindForm';
import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import CustomerFindForm from '../../../common/customerFindForm/customerFindForm';
// import specificCriteriaService from './specificCriteria.svc';
// import specificCriteriaQuery from './workInstructionSpecCritQuery/workInstructionSpecCritQuery';
import specificCriteriaDetail from './workInstructionStepSpecCritDetail/workInstructionStepSpecCritDetail';
import specificCriteriaList from './workInstructionStepSpecCritList/workInstructionStepSpecCritList';
import specificCriteriaReview from './workInstructionStepSpecCritReview/workInstructionStepSpecCritReview';
import specificCriteriaUsage from './workInstructionStepSpecCritUsage/workInstructionStepSpecCritUsage';
import { SpecificCriteriaDomain } from '../../../codeMaintenance/specificCriteria/specificCriteria.domain';
// import specificCriteriaService from '../../../codeMaintenance/specificCriteria/specificCriteria.svc';
import 'angular-ui-sortable';
// import template from './workInstructionStepSpecificCriteria.html-modified.js';
// import controller from '../../../codeMaintenance/specificCriteria/specificCriteriaState.controller';
import { SpecificCriteria } from './../../../codeMaintenance/specificCriteria/specificCriteria.component';
import { SpecificCriteriaService } from './../../../codeMaintenance/specificCriteria/specificCriteria.service';
import { SpecificCriteriaReview } from './../../../codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.component';
import { SpecificCriteriaList } from './../../../codeMaintenance/specificCriteria/specificCriteriaList/specificCriteriaList.component';
import { SpecificCriteriaFormView } from './../../../codeMaintenance/specificCriteria/specificCriteriaFormView/specificCriteriaFormView.component';
import { SpecificCriteriaUsage } from './../../../codeMaintenance/specificCriteria/specificCriteriaUsage/specificCriteriaUsage.component';

let workInstructionSpecificCriteriaComponent = function() {
    return {
        "template":         '<div></div>',    // Need to add template from SpecificCriteria when migrating to angular
        SpecificCriteria,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let workInstructionStepSpecificCriteria = angular.module('workInstructionStepSpecificCriteria', [
    'ui.router',
    'ui.bootstrap',
    SpecificCriteriaReview,
    SpecificCriteriaList,
    SpecificCriteriaFormView,
    SpecificCriteriaUsage,
    // specificCriteriaQuery.name,
    'operationfindform', 'processcodefindform',
    'partnumberfindform', 'customerfindform',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workinstructionsteprelation.workinstructionstepspecificcriteria', {
                "abstract": true,
                "url":      '/workinstructionstepspecificcriteria',
                "template": '<workinstructionstepspecificcriteria></workinstructionstepspecificcriteria>'
            });
    })
    .directive('workinstructionstepspecificcriteria', workInstructionSpecificCriteriaComponent)
    .factory('specificcriteriadomain', SpecificCriteriaDomain.factory)
    .factory('specificcriteriaservice', SpecificCriteriaService.factory);

export default workInstructionStepSpecificCriteria;