'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import workOrderTravellerComponent from './workOrderTraveller.component';
import workOrderTravellerService from './workOrderTraveller.svc';
import PartNumberFindForm from '../common/partNumberFindForm/partNumberFindForm';
import WorkOrderFindForm from '../common/workOrderFindForm/workOrderFindForm';
import ProjectFindForm from '../common/projectFindForm/projectFindForm';
import workCenterFindForm from '../common/workCenterFindForm/workCenterFindForm';
import RouteCodeFindForm  from '../common/routeCodeFindForm/routeCodeFindForm';


let workOrderTraveller = angular.module('workordertraveller', [
    'ui.router','dx','ngSanitize','app.common', PartNumberFindForm.name, WorkOrderFindForm.name,
    ProjectFindForm.name, workCenterFindForm.name, RouteCodeFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workordertraveller', {
                url: '/workordertraveller',
                template: '<workordertraveller></workordertraveller>'
            });
    })
.directive('workordertraveller', workOrderTravellerComponent)
.factory('workOrderTravellerService', workOrderTravellerService.factory);

export default workOrderTraveller;