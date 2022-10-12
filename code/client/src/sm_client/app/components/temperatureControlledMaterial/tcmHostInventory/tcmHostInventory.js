// LINT_TAG 46A933046ECB320006D657D6AAD85ECA256908B4CF21C7FD60FD0B9A324C747D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import queryBuilder from '../../common/queryBuilder/queryBuilder';
import tcmHostInventoryService from './tcmHostInventory.svc';
import tcmHostInventoryDomain from './tcmHostInventory.domain';
import tcmHostInventoryComponent from './tcmHostInventory.component';
import tcmHostInventoryList from './tcmHostInventoryList/tcmHostInventoryList';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

let tcmHostInventory = angular.module('app.tcmHostInventory', [
    'ui.router',
    'dx',
    'ngSanitize',
    'app.common',
    tcmHostInventoryList.name,
    queryBuilder.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.tcmhostinventory', {
                "abstract": true,
                "url":      '/tcmhostinventory',
                "template": '<tcmhostinventory></tcmhostinventory>'
            });
    })
    .directive('tcmhostinventory', tcmHostInventoryComponent)
    .factory('tcmHostInventoryService', tcmHostInventoryService.factory)
    .factory('tcmHostInventoryDomain', tcmHostInventoryDomain.factory);

export default tcmHostInventory;
