// LINT_TAG 6FED8690F0499F615A9459AC4B25619CDB85FC776FF8D3724A4169D32C5F56BE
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
