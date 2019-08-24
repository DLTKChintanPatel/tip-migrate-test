// LINT_TAG FF644D391A9F5F27341AFCC0044372D515A15A0B6FC75D2879E7CAECFE376F12
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import ncListService from './ncList.svc';
import ncListComponent from './ncList.component';
import massReassCommForNcCa from '../../common/massReassCommForNcCa/massReassCommForNcCa';

let ncList = angular.module('ncList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'massreasscommforncca'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.nclist', {
                "url":      '/nclist',
                "template": '<nclist></nclist>',
                "params":   { "data": null }
            });
    })
    .directive('nclist', ncListComponent)
    .factory('ncListService', [ '$compile', ncListService.factory ]);

export default ncList;
