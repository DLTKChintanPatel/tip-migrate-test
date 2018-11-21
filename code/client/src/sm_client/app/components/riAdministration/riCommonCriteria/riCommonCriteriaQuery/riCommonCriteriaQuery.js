// LINT_TAG A664780EDF9F431AC759957333164E53CCD2BF46C4CBB7EDD55CF9AFE04E0C29
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import riCommonCriteriaQueryComponent from './riCommonCriteriaQuery.component';
import riCommonCriteriaQueryService from './riCommonCriteriaQuery.svc';
// import operationFindForm from '../../../common/operationFindForm/operationFindForm';
// import processCodeFindForm from '../../../common/processCodeFindForm/processCodeFindForm';
// import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
// import CustomerFindForm from '../../../common/customerFindForm/customerFindForm';

let riCommonCriteriaQuery = angular.module('riCommonCriteriaQuery', [
    'ui.router','dx','ngSanitize','app.common', 'grid',
    // 'operationfindform','processcodefindform',
    // 'partnumberfindform','customerfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ricommoncriteria.ricommoncriteriaquery', {
                url: '/ricommoncriteriaquery',
                template: '<ricommoncriteriaquery></ricommoncriteriaquery>',
                params: {
                    accessType : null, 
                },
            });
    })
.directive('ricommoncriteriaquery', riCommonCriteriaQueryComponent)
.factory('riCommonCriteriaQueryService', riCommonCriteriaQueryService.factory);

export default riCommonCriteriaQuery;