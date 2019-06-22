// LINT_TAG 262B1DCE162E3E825666ADC73F3D53598537EDCC8DB23A36999D50F6622D0294
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import costWorkTypeListComponent from './costWorkTypeList.component';
import costWorkTypeListService from './costWorkTypeList.svc';

let costWorkTypeList = angular.module('costWorkTypeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.costworktype.costworktypelist', {
                url: '/costworktypelist',
                template: '<costworktypelist></costworktypelist>'
            });
    })
.directive('costworktypelist', costWorkTypeListComponent)
.factory('costWorkTypeListService', costWorkTypeListService.factory);

export default costWorkTypeList;