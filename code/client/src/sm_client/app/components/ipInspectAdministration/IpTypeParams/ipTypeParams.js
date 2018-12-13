// LINT_TAG 5B0C6A1E028EFD527FB8599B9693D8F40DB025BBE9326CB14F44E6E78F5EC15A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import ipTypeParamsComponent from './ipTypeParams.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import ipTypeParamsService from './ipTypeParams.svc';
import ipTypeParamsActivation from './ipTypeParamsActivation/ipTypeParamsActivation';
import ipTypeParamsList from './ipTypeParamsList/ipTypeParamsList';
import ipTypeParamsIntegration from './ipTypeParamsIntegration/ipTypeParamsIntegration';
import ipTypeParamsCodeUsage from './ipTypeParamsCodeUsage/ipTypeParamsCodeUsage';
import ipTypeParamsCriteria from './ipTypeParamsCriteria/ipTypeParamsCriteria';
import ipTypeParamsDefault from './ipTypeParamsDefault/ipTypeParamsDefault';
import ipTypeParamsComments from './ipTypeParamsComments/ipTypeParamsComments';
import ipTypeParamsReportSetup from './ipTypeParamsReportSetup/ipTypeParamsReportSetup';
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
    ipTypeParamsReportSetup.name
    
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