// LINT_TAG 8F6294A5CFCCD3CCD3298207EFF5A38714B76EEC05F4C82B82B5D5D1892A9EE9
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import partGroupComponent from './partGroup.component';
import 'angular-sanitize';
import partGroupService from './partGroup.svc';
import partGroupQuery from './partGroupQuery/partGroupQuery';
import partGroupList from './partGroupList/partGroupList';
import partGroupFormView from './partGroupFormView/partGroupFormView';
import partGroupClauseCodeRelation from './partGroupClauseCodeRelation/partGroupClauseCodeRelation';
import partGroupDomain from './partGroup.domain';

import 'angular-ui-sortable';

let partGroup = angular.module('partgroup', [
    'ui.router',
    'ui.bootstrap',
    partGroupQuery.name,
    partGroupList.name,
    partGroupFormView.name,
    partGroupClauseCodeRelation.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.partgroup', {
                abstract: false,
                url: '/partgroup',
                params: {
                    accessType: null,
                },
                template: '<partgroup></partgroup>'
            });
    })
.directive('partgroup', partGroupComponent)
.factory('partgroupdomain', partGroupDomain.factory)
.factory('partgroupservice', partGroupService.factory)
export default partGroup;
