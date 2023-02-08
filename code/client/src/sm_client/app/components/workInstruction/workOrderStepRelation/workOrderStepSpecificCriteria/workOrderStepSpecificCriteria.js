// LINT_TAG 12266EACF29964261180D910F020E268A55FAD2E9BBC63196A73036CD4B3C44E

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
// import specificCriteriaDetail from './workOrderStepSpecCritDetail/workOrderStepSpecCritDetail';
// import specificCriteriaList from './workOrderStepSpecCritList/workOrderStepSpecCritList';
// import specificCriteriaReview from './workOrderStepSpecCritReview/workOrderStepSpecCritReview';
// import specificCriteriaUsage from './workOrderStepSpecCritUsage/workOrderStepSpecCritUsage';
// import specificCriteriaDomain from '../../../codeMaintenance/specificCriteria/specificCriteria.domain';
// import specificCriteriaService from '../../../codeMaintenance/specificCriteria/specificCriteria.svc';
import 'angular-ui-sortable';
// import template from './workOrderStepSpecificCriteria.html-modified.js';
// import controller from '../../../codeMaintenance/specificCriteria/specificCriteriaState.controller';
import { SpecificCriteria } from './../../../codeMaintenance/specificCriteria/specificCriteria.component';
import { SpecificCriteriaService } from './../../../codeMaintenance/specificCriteria/specificCriteria.service';
import { SpecificCriteriaDomain } from '../../../codeMaintenance/specificCriteria/specificCriteria.domain';
import { SpecificCriteriaReview } from './../../../codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.component';
import { SpecificCriteriaList } from './../../../codeMaintenance/specificCriteria/specificCriteriaList/specificCriteriaList.component';
import { SpecificCriteriaFormView } from './../../../codeMaintenance/specificCriteria/specificCriteriaFormView/specificCriteriaFormView.component';
import { SpecificCriteriaUsage } from './../../../codeMaintenance/specificCriteria/specificCriteriaUsage/specificCriteriaUsage.component';

let workOrderSpecificCriteriaComponent = function() {
    return {
        "template":         '<div></div>',    // Need to add template from SpecificCriteria when migrating to angular
        SpecificCriteria,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let workOrderStepSpecificCriteria = angular.module('workOrderStepSpecificCriteria', [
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
            .state('app.workinstruction.workordersteprelation.workorderstepspecificcriteria', {
                "abstract": true,
                "url":      '/workorderstepspecificcriteria',
                "template": '<workorderstepspecificcriteria></workorderstepspecificcriteria>'
            });
    })
    .directive('workorderstepspecificcriteria', workOrderSpecificCriteriaComponent)
    .factory('specificcriteriadomain', SpecificCriteriaDomain.factory)
    .factory('specificcriteriaservice', SpecificCriteriaService.factory);

export default workOrderStepSpecificCriteria;