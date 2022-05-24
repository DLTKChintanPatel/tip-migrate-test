// LINT_TAG F544F442DD535A213B74057EFBCC6CA03A956744F002AE3EA43FF30FA19794D0
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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