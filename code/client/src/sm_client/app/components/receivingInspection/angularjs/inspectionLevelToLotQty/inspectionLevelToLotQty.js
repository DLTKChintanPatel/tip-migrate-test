// LINT_TAG 6A2FF526996BEEEE1931A0F318CAD9914D5B92A26D96EC1DA511184F70930CA5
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