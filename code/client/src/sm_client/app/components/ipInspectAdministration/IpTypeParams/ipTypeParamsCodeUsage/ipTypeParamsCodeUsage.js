// LINT_TAG ABA2C48B45B35CDDBE603995E634639639CBE55557B872AE899A122EDEACB4A7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import ipTypeParamsCodeUsageComponent from './ipTypeParamsCodeUsage.component';
import ipTypeParamsCodeUsageService from './ipTypeParamsCodeUsage.svc';

let ipTypeParamsCodeUsage = angular.module('ipTypeParamsCodeUsage', [
	'ui.router','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.iptypeparams.iptypeparamscodeusage', {
                url: '/iptypeparamscodeusage',
                template: '<iptypeparamscodeusage></iptypeparamscodeusage>',
            });
    })
.directive('iptypeparamscodeusage', ipTypeParamsCodeUsageComponent)
.factory('ipTypeParamsCodeUsageService', ipTypeParamsCodeUsageService.factory);

export default ipTypeParamsCodeUsage;