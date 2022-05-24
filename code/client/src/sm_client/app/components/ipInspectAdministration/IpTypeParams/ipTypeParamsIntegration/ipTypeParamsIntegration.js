// LINT_TAG ABA2C48B45B35CDDBE603995E634639639CBE55557B872AE899A122EDEACB4A7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import ipTypeParamsIntegrationComponent from './ipTypeParamsIntegration.component';
import ipTypeParamsIntegrationService from './ipTypeParamsIntegration.svc';

let ipTypeParamsIntegration = angular.module('ipTypeParamsIntegration', [
	'ui.router','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.iptypeparams.iptypeparamsintegration', {
                url: '/iptypeparamsintegration',
                template: '<iptypeparamsintegration></iptypeparamsintegration>',
            });
    })
.directive('iptypeparamsintegration', ipTypeParamsIntegrationComponent)
.factory('ipTypeParamsIntegrationService', ipTypeParamsIntegrationService.factory);

export default ipTypeParamsIntegration;