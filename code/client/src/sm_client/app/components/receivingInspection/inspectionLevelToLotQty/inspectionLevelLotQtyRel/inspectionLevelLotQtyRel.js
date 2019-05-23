// LINT_TAG 8855DCC5810167FF660785B01FD9C3F0B08E3D445CE4EFF4025672F842A820A3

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