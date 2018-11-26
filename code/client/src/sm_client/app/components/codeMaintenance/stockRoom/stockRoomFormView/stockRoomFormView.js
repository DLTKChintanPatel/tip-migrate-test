// LINT_TAG 6066B4C01A3EF5543A920468AC54ED019FAAA8474EA6B310EA1040334D9E346F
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
