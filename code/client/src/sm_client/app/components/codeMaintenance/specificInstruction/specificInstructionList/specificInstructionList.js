'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import specificInstructionListComponent from './specificInstructionList.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import specificInstructionListService from './specificInstructionlist.svc'

let specificInstructionList = angular.module('specificinstructionlist', [
    'ui.router','dx','ngSanitize','ui.sortable'
])
.config(($stateProvider, $urlRouterProvider)=>{
    $urlRouterProvider.otherwise('/');

    $stateProvider
        .state('app.codemaintenance.specificinstruction.specificinstructionlist', {
            url: '/specificinstructionlist',
            template: '<specificinstructionlist></specificinstructionlist>'
        });
})
.directive('specificinstructionlist', specificInstructionListComponent)
.factory('specificInstructionListService', specificInstructionListService.factory);

export default specificInstructionList;