// LINT_TAG 5142AE0012829BCF6D844BD7603790A961D4821D79DF50BEE1CFAAB2762EE6E4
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
                    operationCode : null,
                },
            });
    })
.directive('operationcodequery', operationCodeQueryComponent)
.factory('operationCodeQueryService', operationCodeQueryService.factory);

export default operationCodeQuery;