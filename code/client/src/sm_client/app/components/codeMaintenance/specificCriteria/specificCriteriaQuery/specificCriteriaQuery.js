// LINT_TAG 2A9475151284D88775C6DA07EB65582ABD38467DD2470807AE58406A8DD74691
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import specificCriteriaQueryComponent from './specificCriteriaQuery.component';
import specificCriteriaQueryService from './specificCriteriaQuery.svc';
import operationFindForm from '../../../common/operationFindForm/operationFindForm';
import processCodeFindForm from '../../../common/processCodeFindForm/processCodeFindForm';
import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import CustomerFindForm from '../../../common/customerFindForm/customerFindForm';
import loginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm';

let specificCriteriaQuery = angular.module('specificCriteriaQuery', [
    'ui.router','dx','ngSanitize','app.common', 'grid','operationfindform','processcodefindform',
    'partnumberfindform','customerfindform', loginIdFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.specificcriteria.specificcriteriaquery', {
                url: '/specificcriteriaquery',
                template: '<specificcriteriaquery></specificcriteriaquery>',
                params: {
                    accessType : null, 
                },
            });
    })
.directive('specificcriteriaquery', specificCriteriaQueryComponent)
.factory('specificCriteriaQueryService', specificCriteriaQueryService.factory);

export default specificCriteriaQuery;