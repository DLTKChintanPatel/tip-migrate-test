// LINT_TAG 6FA96CFB3405D18197D57B1DEE53B2E96156A1BC17AC813A5AC7C7C0A25B042A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import operationCodeQueryComponent from './operationCodeQuery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import operationCodeQueryService from './operationCodeQuery.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';
import RouteCodeFindForm from '../../../common/routeCodeFindForm/routeCodeFindForm';
// import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
// import TipqaUi from '../../common/tipqaUi/tipqaUi';

let operationCodeQuery = angular.module('operationcodequery', [
    'ui.router','dx','ngSanitize','app.common','ui.sortable', 'routecodefindform'
    // 'adminuidrawer','tipqauicomponent'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.operationcode.operationcodequery', {
                url: '/operationcodequery',
                template: '<operationcodequery></operationcodequery>',
                params: {
                    accessType : null, 
                },
            });
    })
.directive('operationcodequery', operationCodeQueryComponent)
.factory('operationCodeQueryService', operationCodeQueryService.factory);

export default operationCodeQuery;