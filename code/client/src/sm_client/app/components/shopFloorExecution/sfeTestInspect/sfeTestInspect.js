'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';

import sfeTestInspectComponent from './sfeTestInspect.component';
import sfeTestInspectList from './sfeTestInspectList/sfeTestInspectList';
import sfeTestInspectCreate from './sfeTestInspectCreate/sfeTestInspectCreate';
import sfeTestInspectNcCreate from './sfeTestInspectNcCreate/sfeTestInspectNcCreate';
import attachmentBarModule from '../../attachmentBar/attachmentBar';


let sfeTestInspectModule = angular.module('sfetestinspect',[
    'attachmentBar',
    'ui.router',
    'ui.bootstrap',
    sfeTestInspectCreate.name,
    sfeTestInspectList.name,
    sfeTestInspectNcCreate.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.shopfloorexecution.sfetestinspect', {
                abstract: true,
                url: '/sfetestinspect',
                template: '<sfetestinspect></sfetestinspect>'
            });
    })
    .directive('sfetestinspect', sfeTestInspectComponent);
  //  .factory('testInspect', testInspectDomain.factory);

export default sfeTestInspectModule;
