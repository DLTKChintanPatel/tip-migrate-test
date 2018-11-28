// LINT_TAG 885F83057CEA616E199EFF90A35BB387AA61B6A5E6E971CD6EC9D0837930ED24
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import procedureCodeListComponent from './procedureCodeList.component';
import procedureCodeListService from './procedureCodeList.svc';

let procedureCodeList = angular.module('procedureCodeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.procedurecode.procedurecodelist', {
                url: '/procedurecodelist',
                template: '<procedurecodelist></procedurecodelist>'
            });
    })
.directive('procedurecodelist', procedureCodeListComponent)
.factory('procedureCodeListService', procedureCodeListService.factory);

export default procedureCodeList;
