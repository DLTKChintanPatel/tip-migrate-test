// LINT_TAG 202ADC1354F69592A1B90EDD2D7BCE221299EB3FEDD8A94628AD90A2419491D1
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import stockRoomFormViewComponent from './stockRoomFormView.component';
import stockRoomFormViewService from './stockRoomFormView.svc';


let stockRoomFormView = angular.module('stockRoomFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.stockroom.stockroomformview', {
                url: '/stockroomformview',
                template: '<stockroomformview></stockroomformview>'
            });
    })
.directive('stockroomformview', stockRoomFormViewComponent)
.factory('stockRoomFormViewService', stockRoomFormViewService.factory);

export default stockRoomFormView;
