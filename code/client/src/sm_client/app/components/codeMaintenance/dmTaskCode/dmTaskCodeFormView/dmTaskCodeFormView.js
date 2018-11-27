// LINT_TAG 2241C52B647D91E79F0F52F23E92BCA6887B9EB16107445DADDABD809E7D9B25
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import dmTaskCodeFormViewComponent from './dmTaskCodeFormView.component';
import dmTaskCodeFormViewService from './dmTaskCodeFormView.svc';
import skillLevelFindForm from '../../../common/skillLevelFindForm/skillLevelFindForm';

let dmTaskCodeFormView = angular.module('dmtaskcodeFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid', skillLevelFindForm.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.dmtaskcode.dmtaskcodeformview', {
                url: '/dmtaskcodeformview',
                template: '<dmtaskcodeformview></dmtaskcodeformview>',
                params: {
                    'createData': false
                }
            });
    })
.directive('dmtaskcodeformview', dmTaskCodeFormViewComponent)
.factory('dmTaskCodeFormViewService', dmTaskCodeFormViewService.factory);

export default dmTaskCodeFormView;