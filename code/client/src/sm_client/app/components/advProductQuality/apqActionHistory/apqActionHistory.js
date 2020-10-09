// LINT_TAG 522649FDE6C452BAD1DB7EF2323C67C612CCDE3F6F3418B2BA01EE06287AAC81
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
