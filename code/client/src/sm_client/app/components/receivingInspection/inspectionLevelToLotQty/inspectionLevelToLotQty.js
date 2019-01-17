// LINT_TAG 241B76A6E59481C9AD20E5D7665AC8E0DABE77F81C07C9AB65E26D852A91FE2B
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