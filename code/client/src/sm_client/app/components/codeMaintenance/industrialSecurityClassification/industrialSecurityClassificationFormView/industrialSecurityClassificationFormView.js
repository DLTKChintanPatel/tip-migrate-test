// LINT_TAG B72342222500595C4DCD29F28FAD39165FAB641324CC2C36E392BA0310C01DB9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import industrialSecurityClassificationFormViewComponent from './industrialSecurityClassificationFormView.component';
import industrialSecurityClassificationFormViewService from './industrialSecurityClassificationFormView.svc';


let industrialSecurityClassificationFormView = angular.module('industrialSecurityClassificationFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.industrialsecurityclassification.industrialsecurityclassificationformview', {
                url: '/industrialsecurityclassificationformview',
                template: '<industrialsecurityclassificationformview></industrialsecurityclassificationformview>'
            });
    })
.directive('industrialsecurityclassificationformview', industrialSecurityClassificationFormViewComponent)
.factory('industrialSecurityClassificationFormViewService', industrialSecurityClassificationFormViewService.factory);

export default industrialSecurityClassificationFormView;
