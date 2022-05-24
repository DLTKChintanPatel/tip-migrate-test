// LINT_TAG 7C4BCE9A15D7FE5B219E301638232784DAF1AA3D5B96BD0C629FEB358B37E8C0
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import ipTypeParamsComponent from './ipTypeParams.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import ipTypeParamsService from './ipTypeParams.svc';
import ipTypeParamsActivation from './ipTypeParamsActivation/ipTypeParamsActivation';
import ipTypeParamsList from './ipTypeParamsList/ipTypeParamsList';
import ipTypeParamsIntegration from './ipTypeParamsIntegration/ipTypeParamsIntegration';
import ipTypeParamsCodeUsage from './ipTypeParamsCodeUsage/ipTypeParamsCodeUsage';
import ipTypeParamsCriteria from './ipTypeParamsCriteria/ipTypeParamsCriteria';
import ipTypeParamsDefault from './ipTypeParamsDefault/ipTypeParamsDefault';
import ipTypeParamsComments from './ipTypeParamsComments/ipTypeParamsComments';
import ipTypeParamsReportSetup from './ipTypeParamsReportSetup/ipTypeParamsReportSetup';
import ipTypeParamsValidation from './ipTypeParamsValidation/ipTypeParamsValidation';
import ipTypeParamsUiConfig from './ipTypeParamsUiConfig/ipTypeParamsUiConfig';
import ipTypeParamsDomain from './ipTypeParams.domain';

import 'angular-ui-sortable';

let ipTypeParams = angular.module('app.iptypeparams', [
    'ui.router',
    'ui.bootstrap',
    ipTypeParamsActivation.name,
    ipTypeParamsList.name,
    ipTypeParamsIntegration.name,
    ipTypeParamsCodeUsage.name,
    ipTypeParamsCriteria.name,
    ipTypeParamsDefault.name,
    ipTypeParamsComments.name,
    ipTypeParamsReportSetup.name,
    ipTypeParamsValidation.name,
    ipTypeParamsUiConfig.name
    
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.iptypeparams', {
                abstract: true,
                url: '/iptypeparams',
                template: '<iptypeparams></iptypeparams>'
            });
    })
.directive('iptypeparams', ipTypeParamsComponent)
.factory('iptypeparamsdomain', ipTypeParamsDomain.factory)
.factory('iptypeparamsservice', ipTypeParamsService.factory);
export default ipTypeParams;