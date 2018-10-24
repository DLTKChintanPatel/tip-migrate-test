// LINT_TAG FE33179CD709534B9F47A8632213F83B2845BBE046F2309CFD3018F515280BE2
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