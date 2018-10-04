// LINT_TAG 43F19A2433E78265B4D5D2E88191F3544129799AA335FB0E698DEACE5965817F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import workShiftListComponent from './workShiftList.component';
import workShiftListService from './workShiftList.svc';

let workShiftList = angular.module('workShiftList', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.workshift.workshiftlist', {
                url: '/workshiftlist',
                template: '<workshiftlist></workshiftlist>'
            });
    })
    .directive('workshiftlist', workShiftListComponent)
    .factory('workShiftListService', workShiftListService.factory);

export default workShiftList;
