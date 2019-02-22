// LINT_TAG DA22A6464BF8B73EA0DDCC596730211864D81A0A956022031D1868CCA2825351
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
