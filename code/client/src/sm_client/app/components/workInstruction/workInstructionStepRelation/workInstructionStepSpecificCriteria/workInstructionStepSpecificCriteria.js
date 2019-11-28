// LINT_TAG 2D3557C787F2CFB1FCC492065EA14D125E965F8DA4AA843F45B542F093A14108

'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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
import specificCriteriaDomain from '../../../codeMaintenance/specificCriteria/specificCriteria.domain';
import specificCriteriaService from '../../../codeMaintenance/specificCriteria/specificCriteria.svc';
import 'angular-ui-sortable';
import template from './workInstructionStepSpecificCriteria.html!text';
import controller from '../../../codeMaintenance/specificCriteria/specificCriteriaState.controller';

let workInstructionSpecificCriteriaComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let workInstructionStepSpecificCriteria = angular.module('workInstructionStepSpecificCriteria', [
    'ui.router',
    'ui.bootstrap',
    specificCriteriaReview.name,
    specificCriteriaList.name,
    specificCriteriaDetail.name,
    specificCriteriaUsage.name,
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
    .factory('specificcriteriadomain', specificCriteriaDomain.factory)
    .factory('specificcriteriaservice', specificCriteriaService.factory);

export default workInstructionStepSpecificCriteria;