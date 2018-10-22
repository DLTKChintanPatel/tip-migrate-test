// LINT_TAG E8F2D81D1585B0EFCE68FE9D613EF0FEBBBFD3775E54E52F745A08885CE9239
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import commodityCodeComponent from './commodityCode.component';
import 'angular-sanitize';
import commodityCodeService from './commodityCode.svc';
import commodityCodeQuery from './commodityCodeQuery/commodityCodeQuery';
import commodityCodeList from './commodityCodeList/commodityCodeList';
import commodityCodeFormView from './commodityCodeFormView/commodityCodeFormView';
import commodityCodeLoginIdRelation from './commodityCodeLoginIdRelation/commodityCodeLoginIdRelation';
import commodityCodeDomain from './commodityCode.domain';

import 'angular-ui-sortable';

let commodityCode = angular.module('commoditycode', [
    'ui.router',
    'ui.bootstrap',
    commodityCodeQuery.name,
    commodityCodeList.name,
    commodityCodeFormView.name,
    commodityCodeLoginIdRelation.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.commoditycode', {
                abstract: false,
                url: '/commoditycode',
                params: {
                    accessType: null,
                },
                template: '<commoditycode></commoditycode>'
            });
    })
.directive('commoditycode', commodityCodeComponent)
.factory('commoditycodedomain', commodityCodeDomain.factory)
.factory('commoditycodeservice', commodityCodeService.factory)
export default commodityCode;
