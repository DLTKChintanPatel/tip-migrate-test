// LINT_TAG 153979A0FC1CFF0DA622B58CD139157FA704CD66F85A9A0A6A712FC8ACB6FD8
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
