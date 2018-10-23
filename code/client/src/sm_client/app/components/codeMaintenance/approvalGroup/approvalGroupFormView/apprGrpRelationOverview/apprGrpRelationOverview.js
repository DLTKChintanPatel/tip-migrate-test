// LINT_TAG 37DF9008C3D12FE6A21F039027E34DAEEF4FA7D66DB6B9611C6DEDE25ECBA432
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../../grid/grid';
import apprGrpRelationOverviewComponent from './apprGrpRelationOverview.component';
import apprGrpRelationOverviewService from './apprGrpRelationOverview.svc';

let apprGrpRelationOverview = angular.module('apprGrpRelationOverview', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.approvalgroup.approvalgroupformview.apprgrprelationoverview', {
                url: '/apprgrprelationoverview',
                template: '<apprgrprelationoverview></apprgrprelationoverview>'
            });
    })
.directive('apprgrprelationoverview', apprGrpRelationOverviewComponent)
.factory('apprGrpRelationOverviewService', apprGrpRelationOverviewService.factory);

export default apprGrpRelationOverview;