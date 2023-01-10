// LINT_TAG EABEF5E5CE447DEFA6AB1E811B4DAEE4A27C0C85EF0F4A670FF5CF1A5C183A65
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import spcPastResultsQueryComponent from './spcPastResultsQuery.component';
import spcPastResultsQueryService from './spcPastResultsQuery.svc';
import workOrderFindForm from '../../../../common/workOrderFindForm/workOrderFindForm';
import receiverFindForm from '../../../../common/receiverFindForm/receiverFindForm';
import partNumberFindForm from '../../../../common/partNumberFindForm/partNumberFindForm';
import operationFindForm from '../../../../common/operationFindForm/operationFindForm';
import machineCodeFindForm from '../../../../common/machineCodeFindForm/machineCodeFindForm';
import loginIdFindForm from './../../../../common/loginIdFindForm/loginIdFindForm';
import workCenterFindForm from './../../../../common/workCenterFindForm/workCenterFindForm';

let spcPastResultsQuery = angular.module('app.statisticalprocesscontrol.spcpastresults.spcpastresultsquery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    workOrderFindForm.name,
    receiverFindForm.name,
    partNumberFindForm.name,
    operationFindForm.name,
    machineCodeFindForm.name,
    loginIdFindForm.name,
    workCenterFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.statisticalprocesscontrol.spcpastresults.spcpastresultsquery', {
                "url":      '/spcpastresultsquery',
                "template": '<spcpastresultsquery></spcpastresultsquery>'
            });
    })
    .directive('spcpastresultsquery', spcPastResultsQueryComponent)
    .factory('spcPastResultsQueryService', spcPastResultsQueryService.factory);

export default spcPastResultsQuery;
