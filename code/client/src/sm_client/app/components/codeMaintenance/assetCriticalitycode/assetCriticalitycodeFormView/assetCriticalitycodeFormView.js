// LINT_TAG 575C9AAE27842CFDE6A586F5F175CA56C1C93021FBAB8E9712676EE020DCA343
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetCriticalitycodeFormViewComponent from './assetCriticalitycodeFormView.component';
import assetCriticalitycodeFormViewService from './assetCriticalitycodeFormView.svc';

let assetCriticalitycodeFormView = angular.module('assetCriticalitycodeFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.assetcriticalitycode.assetcriticalitycodeformview', {
                url: '/assetcriticalitycodeformview',
                template: '<assetcriticalitycodeformview></assetcriticalitycodeformview>'
            });
    })
.directive('assetcriticalitycodeformview', assetCriticalitycodeFormViewComponent)
.factory('assetCriticalitycodeFormViewService', assetCriticalitycodeFormViewService.factory);

export default assetCriticalitycodeFormView;
