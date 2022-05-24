// LINT_TAG 3844CFA6E85879D67FC2F464EB417CE648BDC4A7053A5C4395FF7439CFE6F92C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import changeDispositionListComponent from './changeDispositionList.component';
import changeDispositionListService from './changeDispositionList.svc';

let changeDispositionList = angular.module('changeDispositionList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.changedisposition.changedispositionlist', {
                "url":      '/changedispositionlist',
                "template": '<changedispositionlist></changedispositionlist>'
            });
    })
    .directive('changedispositionlist', changeDispositionListComponent)
    .factory('changeDispositionListService', changeDispositionListService.factory);

export default changeDispositionList;