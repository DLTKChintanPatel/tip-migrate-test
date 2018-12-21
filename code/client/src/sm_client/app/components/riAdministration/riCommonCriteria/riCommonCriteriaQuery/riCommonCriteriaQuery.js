// LINT_TAG 16DC03A04C5650A98A0AA9C1C22C175BA43F417287BBFCCBBE5B5C0A3D4B52C7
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
// import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';

let riCommonCriteriaQuery = angular.module('riCommonCriteriaQuery', [
    'ui.router','dx','ngSanitize','app.common', 'grid',
    'loginidfindform',
    'skilllevelfindform',
    // 'partnumberfindform',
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