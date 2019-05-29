// LINT_TAG 70EFB0E04F793C69AE648E3DDE83B4EA1107BDB69A8D3FDF4A157A517A507A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';
import motdListComponent from './motdList.component';
import motdListService from './motdList.svc';

let motdList = angular.module('motdlist', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.motd.motdlist', {
                "url":      '/motdlist',
                "template": '<motdlist></motdlist>',
                "params":   {
                    "accessType": null,
                }
            });
    })
    .directive('motdlist', motdListComponent)
    .factory('motdListService', motdListService.factory);

export default motdList;