// LINT_TAG 948B2241B730F6040FA7DD2EA227E4AC25B2BD06B0D5CCD6025E46DE7B4E34F9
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

let spcPastResultsQuery = angular.module('app.statisticalprocesscontrol.spcpastresults.spcpastresultsquery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    workOrderFindForm.name,
    receiverFindForm.name,
    partNumberFindForm.name,
    operationFindForm.name,
    machineCodeFindForm.name,
    loginIdFindForm.name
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
