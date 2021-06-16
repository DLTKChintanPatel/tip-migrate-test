// LINT_TAG EBE48419320CEFCE7678A27C25B6D167EE54B89A51E206DE0BF13561A68C2469
'use strict';

import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import Grid from '../../grid/grid';
import rskActionHistoryComponent from './rskActionHistory.component';
import rskActionHistoryService from './rskActionHistory.svc';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let rskActionHistory = angular.module('rskactionhistory', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    infoDrilldownForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riskmanagement.rskactionhistory', {
                "url":      '/rskactionhistory',
                "template": '<rskactionhistory></rskactionhistory>',
            });
    })
    .directive('rskactionhistory', rskActionHistoryComponent)
    .factory('rskActionHistoryService', rskActionHistoryService.factory);

export default rskActionHistory;
