// LINT_TAG 2B2D6E6945690A3635BFFB5941D34FCA4E94619BBC1A5C8609EA98B08763DDF
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import messageDialogBox from '../../../../../messageDialogBox/messageDialogBox';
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