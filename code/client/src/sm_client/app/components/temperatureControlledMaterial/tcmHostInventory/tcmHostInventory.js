// LINT_TAG B619903B16A5DAB868D49366C0F03FD7CFBFED276B0207065F2E664B5288CEA4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import tcmHostInventoryService from './tcmHostInventory.svc';
import tcmHostInventoryDomain from './tcmHostInventory.domain';
import tcmHostInventoryComponent from './tcmHostInventory.component';

let tcmHostInventory = angular.module('tcmHostInventory', [
    'ui.router', 'dx', 'ngSanitize', 'app.common'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.tcmhostinventory', {
                "url":      '/tcmhostinventory',
                "template": '<tcmhostinventory></tcmhostinventory>'
            });
    })
    .directive('tcmhostinventory', tcmHostInventoryComponent)
    .factory('tcmHostInventoryService', tcmHostInventoryService.factory)
    .factory('tcmHostInventoryDomain', tcmHostInventoryDomain.factory);

export default tcmHostInventory;
