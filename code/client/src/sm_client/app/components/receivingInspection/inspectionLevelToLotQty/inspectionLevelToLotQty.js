// LINT_TAG C9E56458396317FCD84732DBB5B56A4981A1EAD5DA0D0C709BF91DFCF6C89517
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-ui-sortable';
import 'angular-sanitize';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

import inspectionLevelToLotQtyComponent from './inspectionLevelToLotQty.component';
import inspectionLevelToLotQtyService from './inspectionLevelToLotQty.svc';
import inspectionLevelToLotQtyDomain from './inspectionLevelToLotQty.domain';

import InspectionLevelList from './inspectionLevelList/inspectionLevelList';
import InspectionLevelLotQtyRel from './inspectionLevelLotQtyRel/inspectionLevelLotQtyRel';

let inspectionLevelToLotQty = angular.module('app.riinspectionLevelToLotQty', [
    'ui.router',
    'ui.bootstrap',
    messageDialogBox.name,
    InspectionLevelList.name,
    InspectionLevelLotQtyRel.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riinspectionleveltolotqty', {
                "abstract": true,
                "url":      '/riinspectionleveltolotqty',
                "template": '<riinspectionleveltolotqty></riinspectionleveltolotqty>'
            });
    })
    .directive('riinspectionleveltolotqty', inspectionLevelToLotQtyComponent)
    .factory('riinspectionLevelToLotQtyDomain', inspectionLevelToLotQtyDomain.factory)
    .factory('riinspectionLevelToLotQtyService', inspectionLevelToLotQtyService.factory);

export default inspectionLevelToLotQty;