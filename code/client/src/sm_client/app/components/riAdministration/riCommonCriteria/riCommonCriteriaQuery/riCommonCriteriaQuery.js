// LINT_TAG CA09E0ECBDEB64B0317F8445738D27991B5F9822F9290149869FA430870B3CE6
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
import commonCriteriaFindForm from '../../../common/commonCriteriaFindForm/commonCriteriaFindForm';
import loginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm';
import skillLevelFindForm from '../../../common/skillLevelFindForm/skillLevelFindForm';
import criteriaClassCodeFindForm from '../../../common/criteriaClassCodeFindForm/criteriaClassCodeFindForm';
// import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';

let riCommonCriteriaQuery = angular.module('riCommonCriteriaQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    'loginidfindform',
    'skilllevelfindform',
    commonCriteriaFindForm.name,
    criteriaClassCodeFindForm.name
    // 'partnumberfindform',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ricommoncriteria.ricommoncriteriaquery', {
                "url":      '/ricommoncriteriaquery',
                "template": '<ricommoncriteriaquery></ricommoncriteriaquery>',
                "params":   {
                    "accessType": null,
                },
            });
    })
    .directive('ricommoncriteriaquery', riCommonCriteriaQueryComponent)
    .factory('riCommonCriteriaQueryService', riCommonCriteriaQueryService.factory);

export default riCommonCriteriaQuery;