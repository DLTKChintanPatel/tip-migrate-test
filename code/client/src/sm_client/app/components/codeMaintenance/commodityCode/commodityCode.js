// LINT_TAG 4DADA531B6C31A688FB0EC93E40C86785524302AF1A2DE696A55F5ACF6E20D64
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
import commodityCodeDomain from './commodityCode.domain';

import 'angular-ui-sortable';

let commodityCode = angular.module('commoditycode', [
    'ui.router',
    'ui.bootstrap',
    commodityCodeQuery.name,
    commodityCodeList.name,
    commodityCodeFormView.name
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
