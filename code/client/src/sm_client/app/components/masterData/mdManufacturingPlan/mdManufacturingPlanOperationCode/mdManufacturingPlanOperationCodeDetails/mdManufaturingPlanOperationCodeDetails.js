// LINT_TAG C334048C180061A48A2B755B31A0F5E6EE33030F3423A2B72239F5C6E9ED0710
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import operationCodeDetailsComponent from '../../../../codeMaintenance/operationCode/operationCodeDetails/operationCodeDetails.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import 'angular-ui-sortable';
import routeCodeFindForm from '../../../../common/routeCodeFindForm/routeCodeFindForm';
import operationUpdateForm from '../../../../common/operationUpdateForm/operationUpdateForm';

let mdManufacturingPlanOperationCodeDetails = angular.module('mdManufacturingPlanOperationCodeDetails', [
    'ui.router','dx','ngSanitize','app.common','ui.sortable',
    routeCodeFindForm.name,
    operationUpdateForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodedetails', {
                url: '/mdmanufacturingplanoperationcodedetails',
                template: '<mdmanufacturingplanoperationcodedetails></mdmanufacturingplanoperationcodedetails>'
            });
    })
.directive('mdmanufacturingplanoperationcodedetails', operationCodeDetailsComponent);

export default mdManufacturingPlanOperationCodeDetails;