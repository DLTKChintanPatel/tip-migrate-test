// LINT_TAG 57909A943E43D4B9C8816BEBA2EC9609A1D9353A60F913E7C51536D7B83AC2FE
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