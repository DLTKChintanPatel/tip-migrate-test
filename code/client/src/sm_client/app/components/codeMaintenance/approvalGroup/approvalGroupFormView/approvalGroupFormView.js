// LINT_TAG EAC372E6153B0E1D910DE8311B20C5C9AFEA11A8685AFBA818185D834B0EEB66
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