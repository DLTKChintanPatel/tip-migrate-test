// LINT_TAG 202ADC1354F69592A1B90EDD2D7BCE221299EB3FEDD8A94628AD90A2419491D1
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtMasterIdentificationComponent from './gtMasterIdentification.component';
import gtMasterIdentificationService from './gtMasterIdentification.svc';

let gtMasterIdentification = angular.module('gtMasterIdentification', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.gtmaster.gtmasteridentification', {
                url: '/gtmasteridentification',
                template: '<gtmasteridentification></gtmasteridentification>'
            });
    })
.directive('gtmasteridentification', gtMasterIdentificationComponent)
.factory('gtMasterIdentificationService', gtMasterIdentificationService.factory);
export default gtMasterIdentification;
