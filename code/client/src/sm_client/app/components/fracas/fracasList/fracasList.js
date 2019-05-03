// LINT_TAG 17319BCC6C356272368D2BA489B71806CB3B184B00F0E4B09B72B9DD205C02B0
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';
import fracasListComponent from './fracasList.component';
import fracasListService from './fracasList.svc';

let fracasList = angular.module('fracaslist', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.fracas.fracaslist', {
                "url":      '/fracaslist',
                "template": '<fracaslist></fracaslist>'
            });
    })
    .directive('fracaslist', fracasListComponent)
    .factory('fracasListService', fracasListService.factory);

export default fracasList;