// LINT_TAG C7FF93A30CDB799724E978FDBAE2BF7C57958AB407A2B0CEA9A8B647BED3C644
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

let ipInspectResult = angular.module('ipinspectresult', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'infodrilldownform', MemoTextFindForm.name, spcPastResultDetailsStandalone.name, uidForm.name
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