// LINT_TAG 272377B9859A94B700FD521F970AC190796DE97A2E3523D2FB45E3DEF4097F1D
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