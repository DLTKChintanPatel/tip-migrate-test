// LINT_TAG 4065DE0D67F7B02A3C1F67468AD5DE35EB832A7FDC5862BB567948BCD4EDEB5A
'use strict';

import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import Grid from '../../grid/grid';
import cmActionHistoryComponent from './cmActionHistory.component';
import cmActionHistoryService from './cmActionHistory.svc';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let cmActionHistory = angular.module('cmactionhistory', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    infoDrilldownForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.changemanagement.cmactionhistory', {
                "url":      '/cmactionhistory',
                "template": '<cmactionhistory></cmactionhistory>',
            });
    })
    .directive('cmactionhistory', cmActionHistoryComponent)
    .factory('cmActionHistoryService', cmActionHistoryService.factory);

export default cmActionHistory;
