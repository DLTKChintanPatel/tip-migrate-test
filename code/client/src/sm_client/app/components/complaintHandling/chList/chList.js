// LINT_TAG 9E3FC947050C81EA62BA43026FAD0558C63D304A4B4D6E853DCCF2A79F5C3135
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import chListService from './chList.svc';
import chListComponent from './chList.component';
// import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import copyMultiNcForm from '../../common/copyMultiNcForm/copyMultiNcForm';

let chList = angular.module('chList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    // 'infodrilldownform',
    // 'copymultincform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.complainthandling.chlist', {
                "url":      '/chlist',
                "template": '<chlist></chlist>',
                "params":   { "data": null }
            });
    })
    .directive('chlist', chListComponent)
    .factory('chListService', [ '$compile', chListService.factory ]);

export default chList;