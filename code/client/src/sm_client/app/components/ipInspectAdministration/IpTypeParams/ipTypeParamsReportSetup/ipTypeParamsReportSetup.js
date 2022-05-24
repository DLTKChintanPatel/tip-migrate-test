// LINT_TAG ABA2C48B45B35CDDBE603995E634639639CBE55557B872AE899A122EDEACB4A7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import ipTypeParamsReportSetupComponent from './ipTypeParamsReportSetup.component';
import ipTypeParamsReportSetupService from './ipTypeParamsReportSetup.svc';

let ipTypeParamsReportSetup = angular.module('ipTypeParamsReportSetup', [
	'ui.router','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.iptypeparams.iptypeparamsreportsetup', {
                url: '/iptypeparamsreportsetup',
                template: '<iptypeparamsreportsetup></iptypeparamsreportsetup>',
            });
    })
.directive('iptypeparamsreportsetup', ipTypeParamsReportSetupComponent)
.factory('ipTypeParamsReportSetupService', ipTypeParamsReportSetupService.factory);

export default ipTypeParamsReportSetup;