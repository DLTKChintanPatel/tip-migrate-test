'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import operationCustomDataCaptureComponent from './operationCustomDataCapture.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import operationCustomDataCaptureService from './operationCustomDataCapture.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';
import RouteCodeFindForm from '../../../common/routeCodeFindForm/routeCodeFindForm';
// import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
// import TipqaUi from '../../common/tipqaUi/tipqaUi';

let operationCustomDataCapture = angular.module('operationcustomdatacapture', [
    'ui.router','dx','ngSanitize','app.common','ui.sortable', 'routecodefindform'
    // 'adminuidrawer','tipqauicomponent'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.operationcode.operationcustomdatacapture', {
                url: '/operationcustomdatacapture',
                template: '<operationcustomdatacapture></operationcustomdatacapture>'
            });
    })
.directive('operationcustomdatacapture', operationCustomDataCaptureComponent)
.factory('operationCustomDataCaptureService', operationCustomDataCaptureService.factory);

export default operationCustomDataCapture;