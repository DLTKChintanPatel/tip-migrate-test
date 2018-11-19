// LINT_TAG 94FCB64BD42A1B6DF46099FE34CF63B7024D7262618270F0C918109B8B0DFDF7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetLimitationFormViewComponent from './assetLimitationFormView.component';
import assetLimitationFormViewService from './assetLimitationFormView.svc';

let assetLimitationFormView = angular.module('assetLimitationFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.assetlimitation.assetlimitationformview', {
                url: '/assetlimitationformview',
                template: '<assetlimitationformview></assetlimitationformview>'
            });
    })
.directive('assetlimitationformview', assetLimitationFormViewComponent)
.factory('assetLimitationFormViewService', assetLimitationFormViewService.factory);

export default assetLimitationFormView;
