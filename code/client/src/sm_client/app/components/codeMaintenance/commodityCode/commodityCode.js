// LINT_TAG BDF5F0D9AF6F2EC788A41860D52F937BC36EC6F55F67F0BE0142AD44DBB519BE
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
import commodityCodeClauseCodeRelation from './commodityCodeClauseCodeRelation/commodityCodeClauseCodeRelation';
import commodityCodeDomain from './commodityCode.domain';

import 'angular-ui-sortable';

let commodityCode = angular.module('commoditycode', [
    'ui.router',
    'ui.bootstrap',
    commodityCodeQuery.name,
    commodityCodeList.name,
    commodityCodeFormView.name,
    commodityCodeLoginIdRelation.name,
    commodityCodeClauseCodeRelation.name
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
