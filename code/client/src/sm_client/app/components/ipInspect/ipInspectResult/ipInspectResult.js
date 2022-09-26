// LINT_TAG ACBF3958E081A4178A7FFD746F0005F31DD3C9485925FF3C7509D3414B2B4921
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
import uidForm from '../../common/uidForm/uidForm';
import spcPastResultDetailsStandalone from '../../statisticalProcessControl/spcProcess/spcPastResults/spcPastResultsDetails/spcPastResultsDetails.standalone';
// import SFEQueryPopup from '../../../common/sfeQueryPopup/sfeQueryPopup';  , 'sfequerypopup'
// import WorkOrderFindForm from '../../../common/workOrderFindForm/workOrderFindForm';
// import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import linkedNcCreationPrompt from '../../common/linkedNcCreationPrompt/linkedNcCreationPrompt';

let ipInspectResult = angular.module('ipinspectresult', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'infodrilldownform', MemoTextFindForm.name, spcPastResultDetailsStandalone.name, uidForm.name, linkedNcCreationPrompt.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipinspect.ipinspectresult', {
                "url":      '/ipinspectresult',
                "template": '<ipinspectresult></ipinspectresult>'
            });
    })
    .directive('ipinspectresult', ipInspectResultComponent)
    .factory('ipInspectResultService', ipInspectResultService.factory)
    .factory('tcDetailService', tcDetailService.factory);

export default ipInspectResult;