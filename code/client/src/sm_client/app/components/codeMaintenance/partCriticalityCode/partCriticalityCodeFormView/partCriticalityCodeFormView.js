// LINT_TAG 3818F4DA0202CF367E5D0E692A43F1301B84F6B55BAAFE315A29F04A85ED48D7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import partCriticalityCodeFormViewComponent from './partCriticalityCodeFormView.component';
import partCriticalityCodeFormViewService from './partCriticalityCodeFormView.svc';

let partCriticalityCodeFormView = angular.module('partCriticalityCodeFormView', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.partcriticalitycode.partcriticalitycodeformview', {
                url: '/partcriticalitycodeformview',
                template: '<partcriticalitycodeformview></partcriticalitycodeformview>'
            });
    })
.directive('partcriticalitycodeformview', partCriticalityCodeFormViewComponent)
.factory('partCriticalityCodeFormViewService', partCriticalityCodeFormViewService.factory);

export default partCriticalityCodeFormView;
