// LINT_TAG 804629CD5724C25C2843E86F3CBB12554F60E5203FD837ED226BE609BCD15F0E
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
