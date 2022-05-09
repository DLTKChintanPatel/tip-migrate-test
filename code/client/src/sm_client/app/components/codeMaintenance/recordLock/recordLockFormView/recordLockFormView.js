// LINT_TAG 8EF05541E1EC8C6D36A33A158330463D6188F92CDDF1061D16FEE5E018A762AB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import recordLockFormViewComponent from './recordLockFormView.component';
import recordLockFormViewService from './recordLockFormView.svc';

let recordLockFormView = angular.module('recordLockFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.recordlock.recordlockformview', {
                url: '/recordlockformview',
                template: '<recordlockformview></recordlockformview>'
            });
    })
.directive('recordlockformview', recordLockFormViewComponent)
.factory('recordLockFormViewService', recordLockFormViewService.factory);

export default recordLockFormView;