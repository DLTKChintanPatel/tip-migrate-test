// LINT_TAG 204A92DEDBDF50A73EF53CD740A32FCBB109FF0FCBD328812527118CE1EF65F2
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import detectionControlListComponent from './detectionControlList.component';
import detectionControlListService from './detectionControlList.svc';

let detectionControlList = angular.module('detectionControlList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.detectioncontrol.detectioncontrollist', {
                "url":      '/detectioncontrollist',
                "template": '<detectioncontrollist></detectioncontrollist>'
            });
    })
    .directive('detectioncontrollist', detectionControlListComponent)
    .factory('detectionControlListService', detectionControlListService.factory);

export default detectionControlList;