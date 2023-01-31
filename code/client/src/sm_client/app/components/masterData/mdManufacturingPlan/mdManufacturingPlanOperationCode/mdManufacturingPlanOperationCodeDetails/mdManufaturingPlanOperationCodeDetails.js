// LINT_TAG 8E2130CBBEDB3DC67CACC8B57E3EA24AE64F1B8855F9AD5880A9B741186C5C4D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import operationCodeDetailsComponent from '../../../../codeMaintenance/operationCodeOld/operationCodeDetails/operationCodeDetails.component';
import operationCodeDetailsService from '../../../../codeMaintenance/operationCodeOld/operationCodeDetails/operationCodeDetails.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import 'angular-ui-sortable';
import routeCodeFindForm from '../../../../common/routeCodeFindForm/routeCodeFindForm';
import operationUpdateForm from '../../../../common/operationUpdateForm/operationUpdateForm';

let mdManufacturingPlanOperationCodeDetails = angular.module('mdManufacturingPlanOperationCodeDetails', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'ui.sortable',
    routeCodeFindForm.name,
    operationUpdateForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodedetails', {
                "url":      '/mdmanufacturingplanoperationcodedetails',
                "template": '<mdmanufacturingplanoperationcodedetails></mdmanufacturingplanoperationcodedetails>'
            });
    })
    .directive('mdmanufacturingplanoperationcodedetails', operationCodeDetailsComponent)
    .factory('operationCodeDetailsService', operationCodeDetailsService.factory);

export default mdManufacturingPlanOperationCodeDetails;