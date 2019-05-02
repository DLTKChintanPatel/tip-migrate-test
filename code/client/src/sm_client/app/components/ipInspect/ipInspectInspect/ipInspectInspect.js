// LINT_TAG 960CB182261EFA13F7D6E2B47480178C7820A9FE8166F2BB0A2859C38B0A3744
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

let ipInspectInspect = angular.module('ipinspectinspect', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'commoncriteriafindform', 'memotextfindform', 'infodrilldownform', skillValidation.name, assetNumberFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipinspect.ipinspectinspect', {
                url: '/ipinspectinspect',
                template: '<ipinspectinspect></ipinspectinspect>',
				params: {
                    ipSelectRow: null
                }
            });
    })
.directive('ipinspectinspect', ipInspectInspectComponent)
.factory('ipInspectInspectService', ipInspectInspectService.factory);

export default ipInspectInspect;