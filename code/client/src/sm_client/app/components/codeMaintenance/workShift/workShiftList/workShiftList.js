// LINT_TAG D12C94A0D057E4A708E5107288CD2032E0C40621501B55E814752B41C5C8D921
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
