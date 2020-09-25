// LINT_TAG EA65C5E43E47D0E306FC0379DFDA013D2F9C970B6CF30AC0E4F4FFF39FDA3610
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import approvalGroupComponent from './approvalGroup.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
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
import apprGrpRelationOverview from './approvalGroupFormView/apprGrpRelationOverview/apprGrpRelationOverview';
import approvalGroupDomain from './approvalGroup.domain';
import apqLoginIdRelation from './approvalGroupFormView/apqLoginIdRelation/apqLoginIdRelation';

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
    tmLoginIdRelation.name,
    apprGrpRelationOverview.name,
    apqLoginIdRelation.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.approvalgroup', {
                "abstract": true,
                "url":      '/approvalgroup',
                "template": '<approvalgroup></approvalgroup>'
            });
    })
    .directive('approvalgroup', approvalGroupComponent)
    .factory('approvalgroupdomain', approvalGroupDomain.factory)
    .factory('approvalgroupservice', approvalGroupService.factory);
export default approvalGroup;