// LINT_TAG AA0FB6872AE8C547B9D691F1DC5A735AFF9ADBE4723ADEC3615FE08D78B61F4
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
            .state('app.failuremodeeffects.fmeactionhistory', {
                "url":      '/fmeactionhistory',
                "template": '<fmeactionhistory></fmeactionhistory>',
            });
    })
    .directive('fmeactionhistory', fmeActionHistoryComponent)
    .factory('fmeActionHistoryService', fmeActionHistoryService.factory);

export default fmeActionHistory;
