'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import surveyApprovalComponent from './surveyApproval.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import surveyApprovalService from './surveyApproval.svc';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';

let surveyApproval = angular.module('surveyapproval', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable','adminuidrawer','tipqauicomponent','infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.surveyapproval', {
                url: '/surveyapproval',
                template: '<surveyapproval></surveyapproval>'
            });
    })
.directive('surveyapproval', surveyApprovalComponent)
.factory('surveyApprovalService', surveyApprovalService.factory);

export default surveyApproval;
