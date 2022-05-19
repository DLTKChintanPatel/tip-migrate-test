// LINT_TAG EE71DAA5E3F651195BFDB005CDD4EEDFF625B02A0CED745E7C22ED5436D0AEF0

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
import specificCriteriaDetail from './workOrderStepSpecCritDetail/workOrderStepSpecCritDetail';
import specificCriteriaList from './workOrderStepSpecCritList/workOrderStepSpecCritList';
import specificCriteriaReview from './workOrderStepSpecCritReview/workOrderStepSpecCritReview';
import specificCriteriaUsage from './workOrderStepSpecCritUsage/workOrderStepSpecCritUsage';
import specificCriteriaDomain from '../../../codeMaintenance/specificCriteria/specificCriteria.domain';
import specificCriteriaService from '../../../codeMaintenance/specificCriteria/specificCriteria.svc';
import 'angular-ui-sortable';
import template from './workOrderStepSpecificCriteria.html-modified.js';
import controller from '../../../codeMaintenance/specificCriteria/specificCriteriaState.controller';

let workOrderSpecificCriteriaComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let workOrderStepSpecificCriteria = angular.module('workOrderStepSpecificCriteria', [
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
            .state('app.workinstruction.workordersteprelation.workorderstepspecificcriteria', {
                "abstract": true,
                "url":      '/workorderstepspecificcriteria',
                "template": '<workorderstepspecificcriteria></workorderstepspecificcriteria>'
            });
    })
    .directive('workorderstepspecificcriteria', workOrderSpecificCriteriaComponent)
    .factory('specificcriteriadomain', specificCriteriaDomain.factory)
    .factory('specificcriteriaservice', specificCriteriaService.factory);

export default workOrderStepSpecificCriteria;