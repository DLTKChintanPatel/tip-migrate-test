// LINT_TAG 2DE534921B170DDB0956820B27CDED3BFC700BF23DDF7FE83FDA89C05A56EB00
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