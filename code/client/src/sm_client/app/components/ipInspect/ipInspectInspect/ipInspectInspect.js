// LINT_TAG 191F2B9F6D79A0B459FE376F12F30C973B1DB5E2062E6AF7F447846945FF1C9C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import ipInspectInspectComponent from './ipInspectInspect.component';
import ipInspectInspectService from './ipInspectInspect.svc';
import CommonCriteriaFindForm from '../../common/commonCriteriaFindForm/commonCriteriaFindForm';
import MemoTextFindForm from '../../common/memoTextFindForm/memoTextFindForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import skillValidation from "../../common/skillValidation/skillValidation";
import assetNumberFindForm  from '../../common/assetNumberFindForm/assetNumberFindForm';
// import SFEQueryPopup from '../../../common/sfeQueryPopup/sfeQueryPopup';  , 'sfequerypopup'
// import WorkOrderFindForm from '../../../common/workOrderFindForm/workOrderFindForm';
// import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

let ipInspectInspect = angular.module('ipinspectinspect', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'commoncriteriafindform', 'memotextfindform', 'infodrilldownform', skillValidation.name, assetNumberFindForm.name,
    messageDialogBox.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipinspect.ipinspectinspect', {
                "url":      '/ipinspectinspect',
                "template": '<ipinspectinspect></ipinspectinspect>',
                "params":   {
                    "ipSelectRow": null
                }
            });
    })
    .directive('ipinspectinspect', ipInspectInspectComponent)
    .factory('ipInspectInspectService', ipInspectInspectService.factory);

export default ipInspectInspect;