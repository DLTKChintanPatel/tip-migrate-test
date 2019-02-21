// LINT_TAG 6C363A7D8E2A27A1F661B40950A18794640739180C2F46445AB5429D438F5A10
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import tmPersonnelMasterListComponent from './tmPersonnelMasterList.component';
import tmPersonnelMasterListService from './tmPersonnelMasterList.svc';

let tmPersonnelMasterList = angular.module('tmPersonnelMasterList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmpersonnelmaster.tmpersonnelmasterlist', {
                url: '/tmpersonnelmasterlist',
                template: '<tmpersonnelmasterlist></tmpersonnelmasterlist>',
                params: {
                    accessType : null, 
                    module: null
                },
            });
    })
.directive('tmpersonnelmasterlist', tmPersonnelMasterListComponent)
.factory('tmPersonnelMasterListService', tmPersonnelMasterListService.factory);

export default tmPersonnelMasterList;
