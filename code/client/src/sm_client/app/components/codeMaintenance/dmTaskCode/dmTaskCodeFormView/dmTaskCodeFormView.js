// LINT_TAG A6016DD91488C9C6041F76D789840630A150667893B9C072C8769A5060C7C676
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