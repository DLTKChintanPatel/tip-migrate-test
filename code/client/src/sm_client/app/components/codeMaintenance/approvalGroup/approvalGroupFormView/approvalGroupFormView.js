// LINT_TAG 1755998D9D93EC53CA80A9C9504E53222F179EFCC4F373653B6524F74D16495B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import approvalGroupFormViewComponent from './approvalGroupFormView.component';
import approvalGroupFormViewService from './approvalGroupFormView.svc';

let approvalGroupFormView = angular.module('approvalGroupFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.approvalgroup.approvalgroupformview', {
                url: '/approvalgroupformview',
                params: {
                    redirectToState: null
                },
                template: '<approvalgroupformview></approvalgroupformview>'
            });
    })
.directive('approvalgroupformview', approvalGroupFormViewComponent)
.factory('approvalGroupFormViewService', approvalGroupFormViewService.factory);

export default approvalGroupFormView;