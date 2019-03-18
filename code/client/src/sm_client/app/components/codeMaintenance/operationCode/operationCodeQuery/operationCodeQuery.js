// LINT_TAG 4711A05DF89ECB957CF37E653C4A02259E8F51F80D70D576235FFE4CDCEA6436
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