'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import specificCriteriaQueryComponent from './specificCriteriaQuery.component';
import specificCriteriaQueryService from './specificCriteriaQuery.svc';
import operationFindForm from '../../../common/operationFindForm/operationFindForm';
import processCodeFindForm from '../../../common/processCodeFindForm/processCodeFindForm';
import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import CustomerFindForm from '../../../common/customerFindForm/customerFindForm';

let specificCriteriaQuery = angular.module('specificCriteriaQuery', [
    'ui.router','dx','ngSanitize','app.common', 'grid','operationfindform','processcodefindform',
    'partnumberfindform','customerfindform'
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