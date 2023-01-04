// LINT_TAG C334048C180061A48A2B755B31A0F5E6EE33030F3423A2B72239F5C6E9ED0710
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import operationCodeDetailsComponent from './operationCodeDetails.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import operationCodeDetailsService from './operationCodeDetails.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';
import RouteCodeFindForm from '../../../common/routeCodeFindForm/routeCodeFindForm';
import OperationUpdateForm from '../../../common/operationUpdateForm/operationUpdateForm';
// import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
// import TipqaUi from '../../common/tipqaui/tipqaUi';

let operationCodeDetails = angular.module('operationcodedetails', [
    'ui.router','dx','ngSanitize','app.common','ui.sortable', 'routecodefindform', 'operationupdateform'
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