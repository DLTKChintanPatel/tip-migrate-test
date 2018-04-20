'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

import sfeIPInspectComponent from './sfeIPInspect.component';
import sfeIPInspectList from './sfeIPInspectList/sfeIPInspectList';
import sfeIPInspectIdent from './sfeIPInspectIdent/sfeIPInspectIdent';
import sfeIPInspectInspect from './sfeIPInspectInspect/sfeIPInspectInspect';
import sfeIPInspectResult from './sfeIPInspectResult/sfeIPInspectResult';
import attachmentBarModule from '../../attachmentBar/attachmentBar';


let sfeIPInspectModule = angular.module('sfeipinspect',[
    'attachmentBar',
    'ui.router',
    'ui.bootstrap',
    sfeIPInspectResult.name,
    sfeIPInspectInspect.name,
    sfeIPInspectIdent.name,
    sfeIPInspectList.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.shopfloorexecution.sfeipinspect', {
                abstract: true,
                url: '/sfeipinspect',
                template: '<sfeipinspect></sfeipinspect>'
            });
    })
    .directive('sfeipinspect', sfeIPInspectComponent);

export default sfeIPInspectModule;
