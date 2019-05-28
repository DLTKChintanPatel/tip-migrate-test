// LINT_TAG A381FA1945DB7DFDC8E6E94EA9776A4741B69E4DA083FAEF9BCE172EFDE8616E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../../grid/grid';
import traceElementStatusQueryComponent from './traceElementStatusQuery.component';
import traceElementStatusQueryService from './traceElementStatusQuery.svc';
import partNumberFindForm from '../../../../common/partNumberFindForm/partNumberFindForm';
import workOrderFindForm from '../../../../common/workOrderFindForm/workOrderFindForm';
import operationFindForm from '../../../../common/operationFindForm/operationFindForm';
import factoryFindForm from '../../../../common/factoryFindForm/factoryFindForm';
import locationFindForm from '../../../../common/locationFindForm/locationFindForm';
import workCenterFind from '../../../../common/workCenterFind/workCenterFind';
import reassigneeFindForm from '../../../../common/reassigneeFindForm/reassigneeFindForm';
import routeCodeFindForm from '../../../../common/routeCodeFindForm/routeCodeFindForm';
import projectFindForm from '../../../../common/projectFindForm/projectFindForm';

let traceElementStatusQuery = angular.module('traceElementStatusQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common',
    'grid', 'partnumberfindform', 'operationfindform', 'workorderfindform',
    'factoryfindform', 'workcenterfind', 'locationfindform', 'reassigneefindform',
    'routecodefindform', 'projectfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.traceelementstatus.traceelementstatusquery', {
                "url":      '/traceelementstatusquery',
                "template": '<traceelementstatusquery></traceelementstatusquery>',
                "params":   {
                    "accessType": null,
                },
            });
    })
    .directive('traceelementstatusquery', traceElementStatusQueryComponent)
    .factory('traceElementStatusQueryService', traceElementStatusQueryService.factory);

export default traceElementStatusQuery;