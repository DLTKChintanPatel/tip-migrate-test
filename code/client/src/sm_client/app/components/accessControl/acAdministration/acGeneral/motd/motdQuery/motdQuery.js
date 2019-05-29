// LINT_TAG F79F6AD0C87532C102627DC47DCDB696A3FB79437350104161287B78B23B5236
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';
import motdQueryComponent from './motdQuery.component';
import motdQueryService from './motdQuery.svc';

let motdQuery = angular.module('motdlist', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.motd.motdlist', {
                "url":      '/motdlist',
                "template": '<motdlist></motdlist>'
            });
    })
    .directive('motdlist', motdQueryComponent)
    .factory('motdQueryService', motdQueryService.factory);

export default motdQuery;