'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

import testInspectComponent from './testinspect.component';
import testInspectList from './testInspectList/testInspectList';
//import testInspectDetail from './testinspectdetail/testinspectdetail';
import attachmentBarModule from '../attachmentBar/attachmentBar';


let testInspectModule = angular.module('app.testinspect',[
    'attachmentBar',
    'ui.router',
    'ui.bootstrap',
//    testInspectDetail.name,
    testInspectList.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.testinspect', {
                abstract: true,
                url: '/testinspect',
                template: '<testinspect></testinspect>'
            });
    })
    .directive('testinspect', testInspectComponent);
  //  .factory('testInspect', testInspectDomain.factory);

export default testInspectModule;
