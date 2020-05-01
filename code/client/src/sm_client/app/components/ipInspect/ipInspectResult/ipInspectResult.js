// LINT_TAG B36E42D7E82E2BC1DE9E1641F5652C2B5DFEB53F9773487A95AAC52413CBBA9B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import ipInspectResultComponent from './ipInspectResult.component';
import ipInspectResultService from './ipInspectResult.svc';
import tcDetailService from './../../traceableConfiguration/tcDetail/tcDetail.svc';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import MemoTextFindForm from '../../common/memoTextFindForm/memoTextFindForm';
import spcPastResultDetailsStandalone from '../../statisticalProcessControl/spcProcess/spcPastResults/spcPastResultsDetails/spcPastResultsDetails.standalone';
// import SFEQueryPopup from '../../../common/sfeQueryPopup/sfeQueryPopup';  , 'sfequerypopup'
// import WorkOrderFindForm from '../../../common/workOrderFindForm/workOrderFindForm';
// import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';

let ipInspectResult = angular.module('ipinspectresult', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'infodrilldownform',MemoTextFindForm.name, spcPastResultDetailsStandalone.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipinspect.ipinspectresult', {
                url: '/ipinspectresult',
                template: '<ipinspectresult></ipinspectresult>'
            });
    })
.directive('ipinspectresult', ipInspectResultComponent)
.factory('ipInspectResultService', ipInspectResultService.factory)
.factory('tcDetailService', tcDetailService.factory);

export default ipInspectResult;