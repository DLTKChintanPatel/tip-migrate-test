// LINT_TAG 202ADC1354F69592A1B90EDD2D7BCE221299EB3FEDD8A94628AD90A2419491D1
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
