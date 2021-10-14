// LINT_TAG 60F23899238250F3A88E182858DAC455D0196FEC9CCD84BEE9B357D04BF2FCA2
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
                "template": '<consumableinventoryformview></consumableinventoryformview>'
            });
    })
    .directive('consumableinventoryformview', consumableInventoryFormViewComponent)
    .factory('consumableInventoryFormViewService', consumableInventoryFormViewService.factory);

export default consumableInventoryFormView;