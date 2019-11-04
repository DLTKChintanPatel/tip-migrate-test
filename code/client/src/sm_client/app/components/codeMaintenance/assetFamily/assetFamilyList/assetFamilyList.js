// LINT_TAG F037D74A13EAD76FFBF5D58F019DDA7921AFC71C1F0D9D25AD2BB805E948FE51
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetFamilyListComponent from './assetFamilyList.component';
import assetFamilyListService from './assetFamilyList.svc';

let assetFamilyList = angular.module('assetFamilyList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.assetfamily.assetfamilylist', {
                "url":      '/assetfamilylist',
                "template": '<assetfamilylist></assetfamilylist>'
            });
    })
    .directive('assetfamilylist', assetFamilyListComponent)
    .factory('assetFamilyListService', assetFamilyListService.factory);

export default assetFamilyList;