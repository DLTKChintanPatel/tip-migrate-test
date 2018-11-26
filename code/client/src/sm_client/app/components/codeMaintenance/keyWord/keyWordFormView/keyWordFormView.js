// LINT_TAG EBB5C00D41AC0D1FF60F5EC53185F1D01175D0D93ACB6B5010F10B4B8DD0D548
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import keywordFormViewComponent from './keywordFormView.component';
import keywordFormViewService from './keywordFormView.svc';

let keywordFormView = angular.module('keywordFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.keyword.keywordformview', {
                url: '/keywordformview',
                template: '<keywordformview></keywordformview>'
            });
    })
.directive('keywordformview', keywordFormViewComponent)
.factory('keywordFormViewService', keywordFormViewService.factory);

export default keywordFormView;