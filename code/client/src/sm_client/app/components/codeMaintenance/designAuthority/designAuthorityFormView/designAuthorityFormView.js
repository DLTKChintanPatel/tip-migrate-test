// LINT_TAG 960A553F90D15DCA14E3B80403EDD762CB4382243EB8F91CD37F2F7EE0C1E556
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