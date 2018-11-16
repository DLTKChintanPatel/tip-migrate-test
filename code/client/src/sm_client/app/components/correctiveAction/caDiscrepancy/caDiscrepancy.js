// LINT_TAG A7BB9C6FD6BD1F02E653149E0EC0939D64C016936E01C776B141EC6974F02FDC
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import caDiscrepancyComponent from './caDiscrepancy.component';
import caDiscrepancyService from './caDiscrepancy.svc';
import ReassigneeFindForm from '../../common/reassigneeFindForm/reassigneeFindForm';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import DataSegmentFindForm from './../../common/dataSegmentFindForm/dataSegmentFindForm';

let caDiscrepancy = angular.module('caDiscrepancy', [
	'ui.router','dx','ngSanitize','app.common', 'grid','reassigneefindform','zoommemoform', 'infodrilldownform', 'datasegmentfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.correctiveaction.cadiscrepancy', {
                url: '/cadiscrepancy',
                template: '<cadiscrepancy></cadiscrepancy>'
            });
    })
.directive('cadiscrepancy', caDiscrepancyComponent)
.factory('caDiscrepancyService', caDiscrepancyService.factory);

export default caDiscrepancy;