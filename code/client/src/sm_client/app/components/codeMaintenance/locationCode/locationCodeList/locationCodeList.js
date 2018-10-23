// LINT_TAG 30F4052F4E059FD0D6399C242E102C13181E4BA66E6663F260EF753BD602DF8E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import locationCodeListComponent from './locationCodeList.component';
import locationCodeListService from './locationCodeList.svc';

let locationCodeList = angular.module('locationCodeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.locationcode.locationcodelist', {
                url: '/locationcodelist',
                template: '<locationcodelist></locationcodelist>'
            });
    })
.directive('locationcodelist', locationCodeListComponent)
.factory('locationCodeListService', locationCodeListService.factory);

export default locationCodeList;
