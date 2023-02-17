// LINT_TAG FAFA195EF5820F851AEF3A39BE6CBD0D744F5AD1EDB6A0A772C4CF93FB1FC7E1
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import ipTypeListComponent from './ipTypeList.component';
import ipTypeListService from './ipTypeList.service';

let ipTypeList = angular.module('ipTypeList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipinspect.iptypelist', {
                "url":      '/iptypelist',
                "template": '<iptypelist></iptypelist>'
            });
    })
    .directive('iptypelist', ipTypeListComponent)
    .factory('ipTypeListService', ipTypeListService.factory);

export default ipTypeList;
