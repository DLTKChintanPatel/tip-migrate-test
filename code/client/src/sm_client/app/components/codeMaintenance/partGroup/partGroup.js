// LINT_TAG D50CA737E1655976F2300F4E26E1766E389BFCE172A166963919783C33D99F78
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import partGroupComponent from './partGroup.component';
import 'angular-sanitize';
import partGroupService from './partGroup.svc';
// import partGroupQuery from './partGroupQuery/partGroupQuery';
// import partGroupList from './partGroupList/partGroupList';
// import partGroupFormView from './partGroupFormView/partGroupFormView';
import partGroupClauseCodeRelation from './partGroupClauseCodeRelation/partGroupClauseCodeRelation';
import partGroupDomain from './partGroup.domain';

import { downgradeComponent } from '@angular/upgrade/static';
import { PartGroupQuery } from './partGroupQuery/partGroupQuery.component';
import { PartGroupFormView } from './partGroupFormView/partGroupFormView.component';

import 'angular-ui-sortable';
import { PartGroupList } from './partGroupList/partGroupList.component';

let partGroup = angular.module('partgroup', [
    'ui.router',
    'ui.bootstrap',
    // partGroupQuery.name,
    // partGroupList.name,
    // partGroupFormView.name,
    partGroupClauseCodeRelation.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.partgroup', {
                "abstract": false,
                "url":      '/partgroup',
                "params":   {
                    "accessType": null,
                },
                "template": '<partgroup></partgroup>'
            });
    })
    .directive('partgroup', partGroupComponent)
    .directive('partgroupquery', downgradeComponent({ "component": PartGroupQuery }))
    .directive('partgroupquery', downgradeComponent({ "component": PartGroupFormView }))
    .directive('partgroupquery', downgradeComponent({ "component": PartGroupList }))
    .factory('partgroupdomain', partGroupDomain.factory)
    .factory('partgroupservice', partGroupService.factory);
export default partGroup;
