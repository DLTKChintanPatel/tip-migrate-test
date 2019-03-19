// LINT_TAG 744CDB4A4C724F51607B3A549FE26CA505B71A1D6C25B70ACD1B3BF5464CFF04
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
                template: '<gtmasteridentification></gtmasteridentification>',
                params: {
                    creationInitiated : false
                }
            });
    })
.directive('gtmasteridentification', gtMasterIdentificationComponent)
.factory('gtMasterIdentificationService', gtMasterIdentificationService.factory);
export default gtMasterIdentification;
