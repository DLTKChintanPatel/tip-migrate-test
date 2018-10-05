// LINT_TAG CE9A3C01192E7649611C70A77439B8E03FD8635E5F579A1990244D6D1FDE2445
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import workOrderTypeListComponent from './workOrderTypeList.component';
import workOrderTypeListService from './workOrderTypeList.svc';

let workOrderTypeList = angular.module('workOrderTypeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.workordertype.workordertypelist', {
                url: '/workordertypelist',
                template: '<workordertypelist></workordertypelist>'
            });
    })
.directive('workordertypelist', workOrderTypeListComponent)
.factory('workOrderTypeListService', workOrderTypeListService.factory);

export default workOrderTypeList;