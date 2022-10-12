// LINT_TAG 75F3B9418E71C5D3A8ED7C27C829826F72E2ED9EB7D519AF5BF084C7EE95B4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import tcmHostInventoryListService from './tcmHostInventoryList.svc';
import tcmHostInventoryListComponent from './tcmHostInventoryList.component';

let tcmHostInventoryList = angular.module('tcmHostInventoryList', [
    'ui.router', 'dx', 'ngSanitize', 'grid', 'app.common'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.tcmhostinventory.tcmhostinventorylist', {
                "url":      '/tcmhostinventorylist',
                "template": '<tcmhostinventorylist></tcmhostinventorylist>'
            });
    })
    .directive('tcmhostinventorylist', tcmHostInventoryListComponent)
    .factory('tcmHostInventoryListService', tcmHostInventoryListService.factory);

export default tcmHostInventoryList;
