// LINT_TAG 5BBEB1288271B9A3E158F083E600C9AE0AE66A113E2454E9628B486E3E0B7753
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import approvalGroupComponent from './approvalGroup.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import approvalGroupService from './approvalGroup.svc';
import approvalGroupQuery from './approvalGroupQuery/approvalGroupQuery';
import approvalGroupList from './approvalGroupList/approvalGroupList';
import approvalGroupFormView from './approvalGroupFormView/approvalGroupFormView';
import ncLoginIdRelation from './approvalGroupFormView/ncLoginIdRelation/ncLoginIdRelation';
/// import auditResult from './auditResult/auditResult';
import approvalGroupDomain from './approvalGroup.domain';

import 'angular-ui-sortable';

let approvalGroup = angular.module('app.approvalgroup', [
    'ui.router',
    'ui.bootstrap',
    approvalGroupQuery.name,
    approvalGroupList.name,
    approvalGroupFormView.name,
    ncLoginIdRelation.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.approvalgroup', {
                abstract: true,
                url: '/approvalgroup',
                template: '<approvalgroup></approvalgroup>'
            });
    })
.directive('approvalgroup', approvalGroupComponent)
.factory('approvalgroupdomain', approvalGroupDomain.factory)
.factory('approvalgroupservice', approvalGroupService.factory);
export default approvalGroup;