// LINT_TAG 6132C6BC2ED79EDDAC9F87BC03AAA48D24C3E98E3936BD307EB8EE0EDEE8FDD3
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import Grid from '../../grid/grid';
import cmProcessingService from './cmProcessing.svc';
import cmProcessingComponent from './cmProcessing.component';
import partNumberFindForm from  '../../common/partNumberFindForm/partNumberFindForm';

let cmProcessing = angular.module('cmProcessing', [
    'ui.router', 'dx', 'ngSanitize', 'app.common',
    Grid.name,
    partNumberFindForm.name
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