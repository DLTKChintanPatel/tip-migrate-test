// LINT_TAG 213A6E6F959A9C95571B12F5A86C6FA1FB7F92F47FF08C0FE08642B325F75B74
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