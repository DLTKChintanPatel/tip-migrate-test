// LINT_TAG D76A0BA4249E3DE6A2363030F4F66BA7FA3F7CA1F64E6AC405054544FB9F2459
'use strict';

import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import Grid from '../../grid/grid';
import fmeActionHistoryComponent from './fmeActionHistory.component';
import fmeActionHistoryService from './fmeActionHistory.svc';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let fmeActionHistory = angular.module('fmeactionhistory', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    infoDrilldownForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.advproductquality.fmeactionhistory', {
                "url":      '/fmeactionhistory',
                "template": '<fmeactionhistory></fmeactionhistory>',
            });
    })
    .directive('fmeactionhistory', fmeActionHistoryComponent)
    .factory('fmeActionHistoryService', fmeActionHistoryService.factory);

export default fmeActionHistory;
