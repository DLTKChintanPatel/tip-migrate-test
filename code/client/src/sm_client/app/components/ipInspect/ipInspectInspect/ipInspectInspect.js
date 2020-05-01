// LINT_TAG CE2794474742F446BC37698A02F47AF4FCF9D8A516D997CC8AF6F2F2C25AD19B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import ipInspectInspectComponent from './ipInspectInspect.component';
import ipInspectInspectService from './ipInspectInspect.svc';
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

let ipInspectInspect = angular.module('ipinspectinspect', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'commoncriteriafindform', 'memotextfindform', 'infodrilldownform', skillValidation.name, assetNumberFindForm.name,
    messageDialogBox.name, skillLevelOverride.name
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