// LINT_TAG 3CA2DABA638D2AC58FDA0322834740E745673C728E0381EEB28C1F0EACCDDCC4

'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import inspectionLevelLotQtyRelComponent from './inspectionLevelLotQtyRel.component';
import inspectionLevelLotQtyRelService from './inspectionLevelLotQtyRel.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';
import commonCriteriaFindForm from '../../../common/commonCriteriaFindForm/commonCriteriaFindForm';
import messageDialogBox from '../../../messageDialogBox/messageDialogBox';

let inspectionlevellotqtyrel = angular.module('inspectionlevellotqtyrel', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable', commonCriteriaFindForm.name, messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.inspectionleveltolotqty.inspectionlevellotqtyrel', {
                url: '/inspectionlevellotqtyrel',
                template: '<inspectionlevellotqtyrel></inspectionlevellotqtyrel>'
            });
    })
.directive('inspectionlevellotqtyrel', inspectionLevelLotQtyRelComponent)
.factory('inspectionLevelLotQtyRelService', inspectionLevelLotQtyRelService.factory);

export default inspectionlevellotqtyrel;