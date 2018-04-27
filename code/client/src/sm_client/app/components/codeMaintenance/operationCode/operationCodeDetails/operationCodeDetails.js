'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import operationCodeDetailsComponent from './operationCodeDetails.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import operationCodeDetailsService from './operationCodeDetails.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';
import RouteCodeFindForm from '../../../common/routeCodeFindForm/routeCodeFindForm';
// import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
// import TipqaUi from '../../common/tipqaUi/tipqaUi';

let operationCodeDetails = angular.module('operationcodedetails', [
    'ui.router','dx','ngSanitize','app.common','ui.sortable', 'routecodefindform'
    // 'adminuidrawer','tipqauicomponent'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.operationcode.operationcodedetails', {
                url: '/operationcodedetails',
                template: '<operationcodedetails></operationcodedetails>'
            });
    })
.directive('operationcodedetails', operationCodeDetailsComponent)
.factory('operationCodeDetailsService', operationCodeDetailsService.factory);

export default operationCodeDetails;