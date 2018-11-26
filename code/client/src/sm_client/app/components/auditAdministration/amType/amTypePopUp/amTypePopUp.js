// LINT_TAG 517B91EE1F8FD3BA3CA69AE2EBADC92C8A7363F8BA3EEAEBE3F630B646A4FE33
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
