// LINT_TAG B16E3A8DD5790974ED4882D5CB7B770318F047A25BE94AB0F28EF80DA02AC9A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import locationCodeQueryComponent from './locationCodeQuery.component';
import locationCodeQueryService from './locationCodeQuery.svc';
import loginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm';

let locationCodeQuery = angular.module('locationCodeQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid',
    loginIdFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.locationcode.locationcodequery', {
                url: '/locationcodequery',
                template: '<locationcodequery></locationcodequery>'
            });
    })
.directive('locationcodequery', locationCodeQueryComponent)
.factory('locationCodeQueryService', locationCodeQueryService.factory);

export default locationCodeQuery;
