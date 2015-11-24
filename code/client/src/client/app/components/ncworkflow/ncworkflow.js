'use strict';
import angular from 'angular';
import 'angular-ui-router';
import ncworkflowComponent from './ncworkflow.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/bower-devextreme';

let ncworkflowModule = angular.module('ncworkflow', [
	'ui.router'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('ncworkflow', {
                url: '/ncworkflow',
                template: '<ncworkflow></ncworkflow>'
            });
    })
.directive('ncworkflow', ncworkflowComponent);

export default ncworkflowModule;
