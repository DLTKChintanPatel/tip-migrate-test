// LINT_TAG 1B7C98740ED6C6427EBAC9001B481C3AFBF5D8E35C1837AF75E864F63DC9DF0E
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