// LINT_TAG A91E0ADCDF20AD2BB896A6536B1231CB2DF3A7DE5BFCDAB317B61C5B4BE510F8
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import Grid from '../../grid/grid';
import cmProcessingService from './cmProcessing.svc';
import cmProcessingComponent from './cmProcessing.component';

let cmProcessing = angular.module('cmProcessing', [
    'ui.router', 'dx', 'ngSanitize', 'app.common',
    Grid.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider.state('app.changemanagement.cmprocessing', {
            "url":      '/cmprocessing',
            "template": '<cmprocessing></cmprocessing>'
        });
    })
    .directive('cmprocessing', cmProcessingComponent)
    .factory('cmProcessingService', cmProcessingService.factory);

export default cmProcessing;