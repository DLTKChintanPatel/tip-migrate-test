// LINT_TAG 804629CD5724C25C2843E86F3CBB12554F60E5203FD837ED226BE609BCD15F0E
'use strict';

import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import Grid from '../../grid/grid';
import apqActionHistoryComponent from './apqActionHistory.component';
import apqActionHistoryService from './apqActionHistory.svc';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let apqActionHistory = angular.module('apqactionhistory', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    infoDrilldownForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.advproductquality.apqactionhistory', {
                "url":      '/apqactionhistory',
                "template": '<apqactionhistory></apqactionhistory>',
            });
    })
    .directive('apqactionhistory', apqActionHistoryComponent)
    .factory('apqActionHistoryService', apqActionHistoryService.factory);

export default apqActionHistory;
