// LINT_TAG 58E4D3717A8264DAE7948B480771E02B6E0E7778D9F0C47DC23C330AA99610F9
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
// import SFEQueryPopup from '../../../common/sfeQueryPopup/sfeQueryPopup';  , 'sfequerypopup'
// import WorkOrderFindForm from '../../../common/workOrderFindForm/workOrderFindForm';
// import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';

let ipInspectInspect = angular.module('ipinspectinspect', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'commoncriteriafindform', 'memotextfindform', 'infodrilldownform', skillValidation.name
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