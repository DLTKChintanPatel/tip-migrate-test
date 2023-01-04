// LINT_TAG ABA2C48B45B35CDDBE603995E634639639CBE55557B872AE899A122EDEACB4A7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import ipTypeParamsActivationComponent from './ipTypeParamsActivation.component';
import ipTypeParamsActivationService from './ipTypeParamsActivation.svc';

let ipTypeParamsActivation = angular.module('ipTypeParamsActivation', [
	'ui.router','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.iptypeparams.iptypeparamsactivation', {
                url: '/iptypeparamsactivation',
                template: '<iptypeparamsactivation></iptypeparamsactivation>',
            });
    })
.directive('iptypeparamsactivation', ipTypeParamsActivationComponent)
.factory('ipTypeParamsActivationService', ipTypeParamsActivationService.factory);

export default ipTypeParamsActivation;