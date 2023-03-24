// LINT_TAG 46DCF1C3D362BC496FB6FA0FBC792DBE4777BF0A6D9B68B979A04DA65500F66B

'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import inspectionLevelLotQtyRelComponent from './inspectionLevelLotQtyRel.component';
import inspectionLevelLotQtyRelService from './inspectionLevelLotQtyRel.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';
import commonCriteriaFindForm from '../../../common/commonCriteriaFindForm/commonCriteriaFindForm';
import messageDialogBox from '../../../messageDialogBox/messageDialogBox';

let inspectionlevellotqtyrel = angular.module('inspectionlevellotqtyrel', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'ui.sortable', commonCriteriaFindForm.name, messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riinspectionleveltolotqty.inspectionlevellotqtyrel', {
                "url":      '/riinspectionlevellotqtyrel',
                "template": '<riinspectionlevellotqtyrel></riinspectionlevellotqtyrel>'
            });
    })
    .directive('riinspectionlevellotqtyrel', inspectionLevelLotQtyRelComponent)
    .factory('riinspectionLevelLotQtyRelService', inspectionLevelLotQtyRelService.factory);

export default inspectionlevellotqtyrel;