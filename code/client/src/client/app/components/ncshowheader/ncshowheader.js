'use strict';
import angular from 'angular';
import 'angular-ui-router';
import ncshowheaderComponent from './ncshowheader.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/bower-devextreme';

let ncshowheaderModule = angular.module('ncshowheader', [
	'ui.router'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ncshowheader', {
                url: '/ncshowheader',
                template: '<ncshowheader></ncshowheader>'
            });
    })
.directive('ncshowheader', ncshowheaderComponent);

export default ncshowheaderModule;
