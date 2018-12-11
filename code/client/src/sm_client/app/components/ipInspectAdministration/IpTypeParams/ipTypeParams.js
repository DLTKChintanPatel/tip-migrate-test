// LINT_TAG 474C341A5FB69F466E4FB82518F6F5996C28F580CBA8677579A05556729A80BB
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
// import ipTypeParamsValidation from './ipTypeParamsValidation/ipTypeParamsValidation';
// import ipTypeParamsCriteria from './ipTypeParamsCriteria/ipTypeParamsCriteria';
// import ipTypeParamsDefault from './ipTypeParamsDefault/ipTypeParamsDefault';
// import ipTypeParamsComments from './ipTypeParamsComments/ipTypeParamsComments';
import ipTypeParamsDomain from './ipTypeParams.domain';

import 'angular-ui-sortable';

let ipTypeParams = angular.module('app.iptypeparams', [
    'ui.router',
    'ui.bootstrap',
    ipTypeParamsActivation.name,
    ipTypeParamsList.name,
    ipTypeParamsIntegration.name,
    // ipTypeParamsValidation.name,
    // ipTypeParamsCriteria.name,
    // ipTypeParamsDefault.name,
    // ipTypeParamsComments.name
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