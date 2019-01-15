// LINT_TAG 9988FEDC2E80CF98F2F347A20CB8ED00DD10ABC53FCBA3B20F0A52D756642D7E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import sourceCodeListComponent from './sourceCodeList.component';
import sourceCodeListService from './sourceCodeList.svc';

let sourceCodeList = angular.module('sourceCodeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.sourcecode.sourcecodelist', {
                url: '/sourcecodelist',
                template: '<sourcecodelist></sourcecodelist>'
            });
    })
.directive('sourcecodelist', sourceCodeListComponent)
.factory('sourceCodeListService', sourceCodeListService.factory);

export default sourceCodeList;