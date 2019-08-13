// LINT_TAG A18D4EADA7CB687FB53DC9DEA7FB749B4E926CD6F92613EF1C49B1175653E597
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import messageDialogBox from '../../../../../messageDialogBox/messageDialogBox';
import motdQueryComponent from './motdQuery.component';
import motdQueryService from './motdQuery.svc';

let motdQuery = angular.module('motdQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.motd.motdquery', {
                "url":      '/motdquery',
                "template": '<motdquery></motdquery>'
            });
    })
    .directive('motdquery', motdQueryComponent)
    .factory('motdQueryService', motdQueryService.factory);

export default motdQuery;