// LINT_TAG 2241C52B647D91E79F0F52F23E92BCA6887B9EB16107445DADDABD809E7D9B25
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import mdTaskCodeFormViewComponent from './mdTaskCodeFormView.component';
import mdTaskCodeFormViewService from './mdTaskCodeFormView.svc';
import skillLevelFindForm from '../../../common/skillLevelFindForm/skillLevelFindForm';

let mdTaskCodeFormView = angular.module('mdTaskCodeFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid', skillLevelFindForm.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.mdtaskcode.mdtaskcodeformview', {
                url: '/mdtaskcodeformview',
                template: '<mdtaskcodeformview></mdtaskcodeformview>'
            });
    })
.directive('mdtaskcodeformview', mdTaskCodeFormViewComponent)
.factory('mdTaskCodeFormViewService', mdTaskCodeFormViewService.factory);

export default mdTaskCodeFormView;