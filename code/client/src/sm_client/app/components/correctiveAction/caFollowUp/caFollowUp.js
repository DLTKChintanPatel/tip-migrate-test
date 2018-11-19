// LINT_TAG 93106861D35FC65C6A081FCED427144170E115298D653E96E5F4AC0E64426661
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import caFollowUpComponent from './caFollowUp.component';
import caFollowUpService from './caFollowUp.svc';
import ReassigneeFindForm from '../../common/reassigneeFindForm/reassigneeFindForm';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import DataSegmentFindForm from './../../common/dataSegmentFindForm/dataSegmentFindForm';

let caFollowUp = angular.module('caFollowUp', [
	'ui.router','dx','ngSanitize','app.common', 'grid','reassigneefindform', 'zoommemoform', 'infodrilldownform', 'datasegmentfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.correctiveaction.cafollowup', {
                url: '/cafollowup',
                template: '<cafollowup></cafollowup>'
            });
    })
.directive('cafollowup', caFollowUpComponent)
.factory('caFollowUpService', caFollowUpService.factory);

export default caFollowUp;