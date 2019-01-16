// LINT_TAG 7BA5A01D5B5BBC254E9AA5A2E1B63D025C38E9A112C6EC64B163C96A1267B7F5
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

let inspectionLevelToLotQty = angular.module('app.inspectionLevelToLotQty', [
        'ui.router',
        'ui.bootstrap',
        messageDialogBox.name,
        InspectionLevelList.name,
        InspectionLevelLotQtyRel.name
    ])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.inspectionleveltolotqty', {
                abstract: true,
                url: '/inspectionleveltolotqty',
                template: '<inspectionleveltolotqty></inspectionleveltolotqty>'
            });
    })
    .directive('inspectionleveltolotqty', inspectionLevelToLotQtyComponent)
    .factory('inspectionLevelToLotQtyDomain', inspectionLevelToLotQtyDomain.factory)
    .factory('inspectionLevelToLotQtyService', inspectionLevelToLotQtyService.factory)
    
export default inspectionLevelToLotQty;