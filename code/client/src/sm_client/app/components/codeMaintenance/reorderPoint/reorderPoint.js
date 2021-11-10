// LINT_TAG 6E24E1B2178A39527531982C77B0C7C5823B0B1D1B48AAC12543AB40FE374449
'use strict';

import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import angular from 'angular';
import reorderPointComponent from './reorderPoint.component';
import reorderPointService from './reorderPoint.svc';
import toolTypeFindForm  from '../../common/toolTypeFindForm/toolTypeFindForm';
import stockRoomFindForm  from '../../common/stockRoomFindForm/stockRoomFindForm';
import consumableInventoryFindForm  from '../../common/consumableInventoryFindForm/consumableInventoryFindForm';

let reorderPoint = angular.module('app.reorderpoint', [
    'ui.router',
    'ui.bootstrap',
    toolTypeFindForm.name,
    stockRoomFindForm.name,
    consumableInventoryFindForm.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.codemaintenance.reorderpoint', {
                "url":      '/reorderpoint',
                "template": '<reorderpoint></reorderpoint>'
            });
    })
    .directive('reorderpoint', reorderPointComponent)
    .factory('reorderPointService', reorderPointService.factory);

export default reorderPoint;