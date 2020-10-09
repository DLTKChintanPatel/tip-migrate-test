// LINT_TAG 45F5C850DA6DBA0FB72C7B71046CF4A99F3D703350F4E08DED4195C228165045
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
