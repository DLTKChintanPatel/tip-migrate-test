// LINT_TAG 3C3E42CEDB0FE04EE7E2C2CE83072C18553C32077F86AA0D7A61CF6DB1649AA9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import stockRoomLocationFormViewComponent from './stockRoomLocationFormView.component';
import stockRoomLocationFormViewService from './stockRoomLocationFormView.svc';
import loginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm';
let stockRoomLocationFormView = angular.module('stockRoomLocationFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid',  loginIdFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.stockroomlocation.stockroomlocationformview', {
                url: '/stockroomlocationformview',
                template: '<stockroomlocationformview></stockroomlocationformview>'
            });
    })
.directive('stockroomlocationformview', stockRoomLocationFormViewComponent)
.factory('stockRoomLocationFormViewService', stockRoomLocationFormViewService.factory);

export default stockRoomLocationFormView;
