// LINT_TAG 9E90CEFFB23FC0BA7C1CE3D820B2A60910600249C84B33084D1AE2AC2D49C0D8
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtMasterIdentificationComponent from './gtMasterIdentification.component';
import gtMasterIdentificationService from './gtMasterIdentification.svc';

let gtMasterIdentification = angular.module('gtMasterIdentification', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'manufacturerfindform', 'partnumberfindform'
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
