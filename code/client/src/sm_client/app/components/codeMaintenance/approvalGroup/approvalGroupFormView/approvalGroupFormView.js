// LINT_TAG 1CA7EE2B05B4C7998417CAA58CAB59E4A871E9ACE67BB7575D6A1470341FC8FA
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