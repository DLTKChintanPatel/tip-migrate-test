// LINT_TAG B619903B16A5DAB868D49366C0F03FD7CFBFED276B0207065F2E664B5288CEA4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import tcmHostInventoryService from './tcmHostInventoryList.svc';
import tcmHostInventoryComponent from './tcmHostInventoryList.component';

let tcmHostInventoryList = angular.module('tcmHostInventoryList', [
    'ui.router', 'dx', 'ngSanitize','grid', 'app.common'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.tcmhostinventory.tcmhostinventorylist', {
                "url":      '/tcmhostinventorylist',
                "template": '<tcmhostinventorylist></tcmhostinventorylist>'
            });
    })
    .directive('tcmhostinventoryList', tcmHostInventoryComponent)
    .factory('tcmHostInventoryService', tcmHostInventoryService.factory)

export default tcmHostInventoryList;
