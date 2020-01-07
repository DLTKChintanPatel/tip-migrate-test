// LINT_TAG 6CB38BAE4C10773DC5F6030346B41D58CC7A894355D0EB090EEF7A339F10CB57
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gtReprintReceiptsComponent from './gtReprintReceipts.component';
import gtReprintReceiptsService from './gtReprintReceipts.svc';

let gtReprintReceipts = angular.module('app.gtreprintreceipts', [
    'ui.router',
    'ui.bootstrap'
]).config(($stateProvider, $urlRouterProvider) => {
    $urlRouterProvider.otherwise('/');
    $stateProvider
        .state('app.codemaintenance.gtreprintreceipts', {
            "url":      '/gtreprintreceipts',
            "template": '<gtreprintreceipts></gtreprintreceipts>'
        });
})
    .directive('gtreprintreceipts', gtReprintReceiptsComponent)
    .factory('gtReprintReceiptsService', gtReprintReceiptsService.factory);

export default gtReprintReceipts;