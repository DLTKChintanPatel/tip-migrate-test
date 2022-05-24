// LINT_TAG 593ABD97F8A4E57598329D0015586787DE4CA02050D03408E1D83FA291F71F19
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import dmListService from './dmList.svc';
import dmListComponent from './dmList.component';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';

let dmList = angular.module('dmList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.documentmanagement.dmprocess.dmlist', {
                "url":      '/dmlist',
                "template": '<dmlist></dmlist>',
                "params":   { "data": null }
            });
    })
    .directive('dmlist', dmListComponent)
    .factory('dmListService', [ '$compile', dmListService.factory ]);

export default dmList;