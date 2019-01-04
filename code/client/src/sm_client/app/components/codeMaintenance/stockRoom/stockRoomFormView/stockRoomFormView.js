// LINT_TAG E4E698D63E76E5B0E160A35C8435FC0B0AE8AE12CC8744FDA39A7D1ADCF02D7F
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
