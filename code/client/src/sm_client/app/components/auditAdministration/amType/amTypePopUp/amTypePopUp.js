// LINT_TAG 992D72D7503C91C46E4599316F35B8D70686B2FBFB8D032B7265234998E4E42E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amTypePopUpComponent from './amTypePopUp.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';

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
