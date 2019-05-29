// LINT_TAG FEC51FBDCB60BF275E751AB88B9A0E9F6BC018CEE55232A963E4072B99FC0D1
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
import loginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm';
import skillLevelFindForm from '../../../common/skillLevelFindForm/skillLevelFindForm';
import criteriaClassCodeFindForm from '../../../common/criteriaClassCodeFindForm/criteriaClassCodeFindForm';
// import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';

let riCommonCriteriaQuery = angular.module('riCommonCriteriaQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    'loginidfindform',
    'skilllevelfindform',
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