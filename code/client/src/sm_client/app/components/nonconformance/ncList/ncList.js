// LINT_TAG 9D93B735F07356263D1F5118D49E01C8DE1AD3DA12679D7F3826376741B2A7DD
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
import copyMultiNcForm  from '../../common/copyMultiNcForm/copyMultiNcForm';

let ncList = angular.module('ncList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'massreasscommforncca', 'copymultincform'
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
