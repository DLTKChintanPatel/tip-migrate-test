// LINT_TAG 38597424826FD7917B424EED7A22FAF693D5481F83CF2F5B2B16CD6855048EFF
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
import amLoginIdRelation from './approvalGroupFormView/amLoginIdRelation/amLoginIdRelation';
import caLoginIdRelation from './approvalGroupFormView/caLoginIdRelation/caLoginIdRelation';
import chLoginIdRelation from './approvalGroupFormView/chLoginIdRelation/chLoginIdRelation';
import dmLoginIdRelation from './approvalGroupFormView/dmLoginIdRelation/dmLoginIdRelation';
import tmLoginIdRelation from './approvalGroupFormView/tmLoginIdRelation/tmLoginIdRelation';
import approvalGroupDomain from './approvalGroup.domain';

import 'angular-ui-sortable';

let approvalGroup = angular.module('app.approvalgroup', [
    'ui.router',
    'ui.bootstrap',
    approvalGroupQuery.name,
    approvalGroupList.name,
    approvalGroupFormView.name,
    ncLoginIdRelation.name,
    amLoginIdRelation.name,
    caLoginIdRelation.name,
    chLoginIdRelation.name,
    dmLoginIdRelation.name,
    tmLoginIdRelation.name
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