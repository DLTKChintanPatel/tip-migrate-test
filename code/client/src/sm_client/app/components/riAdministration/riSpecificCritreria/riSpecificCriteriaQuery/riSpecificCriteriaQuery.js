'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import riSpecificCriteriaQueryComponent from './riSpecificCriteriaQuery.component';
import riSpecificCriteriaQueryService from './riSpecificCriteriaQuery.svc';
import operationFindForm from '../../../common/operationFindForm/operationFindForm';
import processCodeFindForm from '../../../common/processCodeFindForm/processCodeFindForm';
import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import CustomerFindForm from '../../../common/customerFindForm/customerFindForm';

let riSpecificCriteriaQuery = angular.module('riSpecificCriteriaQuery', [
    'ui.router','dx','ngSanitize','app.common', 'grid','operationfindform','processcodefindform',
    'partnumberfindform','customerfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rispecificcriteria.rispecificcriteriaquery', {
                url: '/rispecificcriteriaquery',
                template: '<rispecificcriteriaquery></rispecificcriteriaquery>',
                params: {
                    accessType : null, 
                },
            });
    })
.directive('rispecificcriteriaquery', riSpecificCriteriaQueryComponent)
.factory('riSpecificCriteriaQueryService', riSpecificCriteriaQueryService.factory);

export default riSpecificCriteriaQuery;