// LINT_TAG 8AC4420A933478CA7A962E48BDE357A7D5E1D5ECACA37B0A41FECD11DCC5680C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import designAuthorityFormViewComponent from './designAuthorityFormView.component';
import designAuthorityFormViewService from './designAuthorityFormView.svc';

let designAuthorityFormView = angular.module('designAuthorityFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.designauthority.designauthorityformview', {
                url: '/designauthorityformview',
                template: '<designauthorityformview></designauthorityformview>'
            });
    })
.directive('designauthorityformview', designAuthorityFormViewComponent)
.factory('designAuthorityFormViewService', designAuthorityFormViewService.factory);

export default designAuthorityFormView;