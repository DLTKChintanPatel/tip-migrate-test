// LINT_TAG E954132CFAAD4534C924C956BCA6C9623233A78F98E8DD93DC8D47D96B10896A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';

import riFaiListComponent from './riFaiList.component';
import riFaiListService from './riFaiList.svc';

let riFaiList = angular.module( 'rifailist', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.rifai.rifailist', {
                "url":      '/rifailist',
                "template": '<rifailist></rifailist>'
            } );
    } )
    .directive( 'rifailist', riFaiListComponent )
    .factory( 'riFaiListService', riFaiListService.factory );

export default riFaiList;