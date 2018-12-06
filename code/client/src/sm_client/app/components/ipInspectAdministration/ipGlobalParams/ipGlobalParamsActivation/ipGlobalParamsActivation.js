// LINT_TAG ABA2C48B45B35CDDBE603995E634639639CBE55557B872AE899A122EDEACB4A7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import ipGlobalParamsActivationComponent from './ipGlobalParamsActivation.component';
import ipGlobalParamsActivationService from './ipGlobalParamsActivation.svc';

let ipGlobalParamsActivation = angular.module('ipGlobalParamsActivation', [
	'ui.router','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipglobalparams.ipglobalparamsactivation', {
                url: '/ipglobalparamsactivation',
                template: '<ipglobalparamsactivation></ipglobalparamsactivation>',
                params: {
                    accessType : null, 
                },
            });
    })
.directive('ipglobalparamsactivation', ipGlobalParamsActivationComponent)
.factory('ipGlobalParamsActivationService', ipGlobalParamsActivationService.factory);

export default ipGlobalParamsActivation;