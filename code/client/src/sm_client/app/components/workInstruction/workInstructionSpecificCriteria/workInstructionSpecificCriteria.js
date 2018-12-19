// LINT_TAG 5E102CBD511E58A15CE585DF12A2A0F5112F0E67ECFD042582A4A4A9FAEAC0FC

'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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
import specificCriteriaDomain from '../../codeMaintenance/specificCriteria/specificCriteria.domain';
import specificCriteriaService from '../../codeMaintenance/specificCriteria/specificCriteria.svc';
import 'angular-ui-sortable';
import template from './workInstructionSpecificCriteria.html!text';
import controller from '../../codeMaintenance/specificCriteria/specificCriteriaState.controller';

let workInstructionSpecificCriteriaComponent = function(){
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

let workInstructionSpecificCriteria = angular.module('workInstructionSpecificCriteria', [
    'ui.router',
    'ui.bootstrap',
    specificCriteriaReview.name,
    specificCriteriaList.name,
    specificCriteriaDetail.name,
    specificCriteriaUsage.name,
    // specificCriteriaQuery.name,
    'operationfindform','processcodefindform',
    'partnumberfindform','customerfindform',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workinstructionspecificcriteria', {
                abstract: true,
                url: '/workinstructionspecificcriteria',
                template: '<workinstructionspecificcriteria></workinstructionspecificcriteria>'
            });
    })
.directive('workinstructionspecificcriteria', workInstructionSpecificCriteriaComponent)
.factory('specificcriteriadomain', specificCriteriaDomain.factory)
.factory('specificcriteriaservice', specificCriteriaService.factory);

export default workInstructionSpecificCriteria;