'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import ncQtySelectComponent from './ncQtySelect.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

let ncQtySelectModule = angular.module('ncQtySelect', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.ncqtyselect', {
                url: '/ncqtyselect',
                template: '<ncqtyselect></ncqtyselect>',
                params: { 
                    nonconformanceListDto: null, 
                    ipStateData: null,
                    fromState: null 
                }                
            });
    })
.directive('ncqtyselect', ncQtySelectComponent);

export default ncQtySelectModule;
