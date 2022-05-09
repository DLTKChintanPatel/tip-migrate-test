'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import specificCriteriaComponent from './specificCriteria.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import specificCriteriaService from './specificCriteria.svc';
import specificCriteriaQuery from './specificCriteriaQuery/specificCriteriaQuery';
import specificCriteriaDetail from './specificCriteriaDetail/specificCriteriaDetail';
import specificCriteriaList from './specificCriteriaList/specificCriteriaList';
import specificCriteriaReview from './specificCriteriaReview/specificCriteriaReview';
import specificCriteriaUsage from './specificCriteriaUsage/specificCriteriaUsage';
import specificCriteriaDomain from './specificCriteria.domain';
import operationFindForm from '../../common/operationFindForm/operationFindForm';
import processCodeFindForm from '../../common/processCodeFindForm/processCodeFindForm';
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import CustomerFindForm from '../../common/customerFindForm/customerFindForm';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';
import workinstructiondomain from '../../workInstruction/workInstruction';
import 'angular-ui-sortable';

let specificCriteria = angular.module('app.specificcriteria', [
    'ui.router',
    'ui.bootstrap',
    'operationfindform','processcodefindform',
    'partnumberfindform','customerfindform',
    specificCriteriaQuery.name,
    specificCriteriaDetail.name,
    specificCriteriaList.name,
    specificCriteriaReview.name,
    specificCriteriaUsage.name,
    messageDialogBox.name,
    workinstructiondomain.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.specificcriteria', {
                abstract: true,
                url: '/specificcriteria',
                template: '<specificcriteria></specificcriteria>'
            });
    })
.directive('specificcriteria', specificCriteriaComponent)
.factory('specificcriteriadomain', specificCriteriaDomain.factory)
.factory('specificcriteriaservice', specificCriteriaService.factory);
export default specificCriteria;