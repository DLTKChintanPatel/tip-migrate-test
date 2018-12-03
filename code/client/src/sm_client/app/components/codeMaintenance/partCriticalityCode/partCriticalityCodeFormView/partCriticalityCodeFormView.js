// LINT_TAG 5E591B6BED6E3B29EC8BF50C44300B8726AB6F106660192D0CEADC38A41C1D2C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import partCriticalityCodeFormViewComponent from './partCriticalityCodeFormView.component';
import partCriticalityCodeFormViewService from './partCriticalityCodeFormView.svc';

let partCriticalityCodeFormView = angular.module('partCriticalityCodeFormView', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.partcriticalitycode.partcriticalitycodeformview', {
                url: '/partcriticalitycodeformview',
                template: '<partcriticalitycodeformview></partcriticalitycodeformview>'
            });
    })
.directive('partcriticalitycodeformview', partCriticalityCodeFormViewComponent)
.factory('partCriticalityCodeFormViewService', partCriticalityCodeFormViewService.factory);

export default partCriticalityCodeFormView;