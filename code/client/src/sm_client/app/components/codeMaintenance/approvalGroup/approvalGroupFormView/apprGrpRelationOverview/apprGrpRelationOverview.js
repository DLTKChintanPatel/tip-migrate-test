// LINT_TAG 42E1B3CE51308515DC88A88BBABC06582C021910FD941D35C55634E9963CE66F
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