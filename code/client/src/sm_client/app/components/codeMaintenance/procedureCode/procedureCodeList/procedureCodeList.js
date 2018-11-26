// LINT_TAG CEAA24066EDF381AE98E8DD7ED0B7417A9961C37BD301C9188928221F16853CF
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
