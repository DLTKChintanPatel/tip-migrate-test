// LINT_TAG F5B3C644A7EE16344252E9FA047AB2CD1E55F3C8BBEB6BE6CB0215FCD597DB46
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

let spcPastResultsQuery = angular.module('app.statisticalprocesscontrol.spcpastresults.spcpastresultsquery', [
    'ui.router','dx','ngSanitize','app.common', 'grid',
    workOrderFindForm.name,
    receiverFindForm.name,
    partNumberFindForm.name,
    operationFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.statisticalprocesscontrol.spcpastresults.spcpastresultsquery', {
                url: '/spcpastresultsquery',
                template: '<spcpastresultsquery></spcpastresultsquery>'
            });
    })
.directive('spcpastresultsquery', spcPastResultsQueryComponent)
.factory('spcPastResultsQueryService', spcPastResultsQueryService.factory);

export default spcPastResultsQuery;
