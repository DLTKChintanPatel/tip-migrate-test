// LINT_TAG ABA2C48B45B35CDDBE603995E634639639CBE55557B872AE899A122EDEACB4A7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import ipTypeParamsValidationComponent from './ipTypeParamsValidation.component';
import ipTypeParamsValidationService from './ipTypeParamsValidation.svc';

let ipTypeParamsValidation = angular.module('ipTypeParamsValidation', [
	'ui.router','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.iptypeparams.iptypeparamsvalidation', {
                url: '/iptypeparamsvalidation',
                template: '<iptypeparamsvalidation></iptypeparamsvalidation>',
            });
    })
.directive('iptypeparamsvalidation', ipTypeParamsValidationComponent)
.factory('ipTypeParamsValidationService', ipTypeParamsValidationService.factory);

export default ipTypeParamsValidation;