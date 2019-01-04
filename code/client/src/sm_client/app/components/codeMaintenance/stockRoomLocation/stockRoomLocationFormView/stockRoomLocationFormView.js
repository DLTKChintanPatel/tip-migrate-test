// LINT_TAG 9EFFBCA82A977B85BE0A2A20825ED66A589DC21946F2E8093FFF78F1C479FB7F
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
