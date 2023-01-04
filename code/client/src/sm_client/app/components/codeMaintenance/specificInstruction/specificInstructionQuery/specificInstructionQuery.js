// LINT_TAG 310C0FC797D654905775EDC50F30E19BE801F7526ED4E733F0AA4454F17E28A2
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import specificInstructionQueryComponent from './specificInstructionQuery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import specificInstructionQueryService from './specificInstructionQuery.svc'

let specificInstructionQuery = angular.module('specificinstructionquery', [
    'ui.router','dx','ngSanitize','ui.sortable'
])
.config(($stateProvider, $urlRouterProvider)=>{
    $urlRouterProvider.otherwise('/');

    $stateProvider
        .state('app.codemaintenance.specificinstruction.specificinstructionquery', {
            url: '/specificinstructionquery',
            template: '<specificinstructionquery></specificinstructionquery>',
            params: {
                operationCode : null,   //Used on create of new NC
            },
        });
})
.directive('specificinstructionquery', specificInstructionQueryComponent)
.factory('specificInstructionQueryService', specificInstructionQueryService.factory);

export default specificInstructionQuery;
