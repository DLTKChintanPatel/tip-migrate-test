// LINT_TAG 492ECB08CA85A4E0CE560A4627EAC5E3938719F2EFAABF1294DBBC49D09270BC
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import ipInspectInspectComponent from './ipInspectInspect.component';
import ipInspectInspectService from './ipInspectInspect.service';
import CommonCriteriaFindForm from '../../common/commonCriteriaFindForm/commonCriteriaFindForm';
import MemoTextFindForm from '../../common/memoTextFindForm/memoTextFindForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import skillValidation from "../../common/skillValidation/skillValidation";
import skillLevelOverride from '../../common/skillLevelOverride/skillLevelOverride';
import assetNumberFindForm  from '../../common/assetNumberFindForm/assetNumberFindForm';
// import SFEQueryPopup from '../../../common/sfeQueryPopup/sfeQueryPopup';  , 'sfequerypopup'
// import WorkOrderFindForm from '../../../common/workOrderFindForm/workOrderFindForm';
// import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';
import critRecMeasurementsPopUp  from '../../common/critRecMeasurementsPopUp/critRecMeasurementsPopUp';
import critAssetUsageEntry  from '../../common/critAssetUsageEntry/critAssetUsageEntry';

let ipInspectInspect = angular.module('ipinspectinspect', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'commoncriteriafindform', 'memotextfindform', infoDrilldownForm.name, skillValidation.name, assetNumberFindForm.name,
    messageDialogBox.name, skillLevelOverride.name, critRecMeasurementsPopUp.name, critAssetUsageEntry.name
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
