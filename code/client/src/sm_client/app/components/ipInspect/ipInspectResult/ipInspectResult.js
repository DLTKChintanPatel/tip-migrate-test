// LINT_TAG 91736698BF3F8A43A5436FBBB83B89F503420BAA76D428F405E827F4F8462300
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import ipInspectResultComponent from './ipInspectResult.component';
import ipInspectResultService from './ipInspectResult.service';
import tcDetailService from './../../traceableConfiguration/tcDetail/tcDetail.svc';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import MemoTextFindForm from '../../common/memoTextFindForm/memoTextFindForm';
import uidForm from '../../common/uidForm/uidForm';
import spcPastResultDetailsStandalone from '../../statisticalProcessControl/spcProcess/spcPastResults/spcPastResultsDetails/spcPastResultsDetails.standalone.module';
// import SFEQueryPopup from '../../../common/sfeQueryPopup/sfeQueryPopup';  , 'sfequerypopup'
// import WorkOrderFindForm from '../../../common/workOrderFindForm/workOrderFindForm';
// import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';

let ipInspectResult = angular.module('ipinspectresult', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', infoDrilldownForm.name, MemoTextFindForm.name, spcPastResultDetailsStandalone.name, uidForm.name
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
