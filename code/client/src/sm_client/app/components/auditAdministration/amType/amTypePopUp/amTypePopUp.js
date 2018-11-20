// LINT_TAG DAB37121680B64881E3D30472475BB5CC939615F763A3E7AE9EFA23F8B5D579
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amTypePopUpComponent from './amTypePopUp.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

let amTypePopUpModule = angular.module('app.amtype.amtypepopup', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.amtype.amtypepopup', {
                url: '/amtypepopup',
                template: '<amtypepopup></amtypepopup>'
            });
    })
.directive('amtypepopup', amTypePopUpComponent);

export default amTypePopUpModule;
