// LINT_TAG 3844CFA6E85879D67FC2F464EB417CE648BDC4A7053A5C4395FF7439CFE6F92C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import changePriorityListComponent from './changePriorityList.component';
import changePriorityListService from './changePriorityList.svc';

let changePriorityList = angular.module('changePriorityList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.changepriority.changeprioritylist', {
                "url":      '/changeprioritylist',
                "template": '<changeprioritylist></changeprioritylist>'
            });
    })
    .directive('changeprioritylist', changePriorityListComponent)
    .factory('changePriorityListService', changePriorityListService.factory);

export default changePriorityList;