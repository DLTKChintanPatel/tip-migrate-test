// LINT_TAG 2D188C07E1015AD3FB72F858C30A3600C36350B1DCDE668005DC76DADFA0FBDA
'use strict';

import 'angular-sanitize';
import 'angular-ui-router';
import angular from 'angular';
import consumableInventoryFormViewComponent from './consumableInventoryFormView.component';
import consumableInventoryFormViewService from './consumableInventoryFormView.svc';
import consumableItemFindForm from '../../../../common/consumableItemFindForm/consumableItemFindForm';

let consumableInventoryFormView = angular.module('consumableInventoryFormView', [
    'ui.router',
    'ui.bootstrap',
    consumableItemFindForm.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.consumableinventory.consumableinventoryformview', {
                "url":      '/consumableinventoryformview',
                "template": '<consumableinventoryformview></binlocationformview>'
            });
    })
    .directive('consumableinventoryformview', consumableInventoryFormViewComponent)
    .factory('consumableInventoryFormViewService', consumableInventoryFormViewService.factory);

export default consumableInventoryFormView;