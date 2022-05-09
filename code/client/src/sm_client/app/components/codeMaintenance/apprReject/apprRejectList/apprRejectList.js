// LINT_TAG C36C53E1FEA6312930C45FEC466CEFCD89481F7FD7E0734127B02106AAC73A75
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import apprRejectListComponent from './apprRejectList.component';
import apprRejectListService from './apprRejectList.svc';

let apprRejectList = angular.module('apprRejectList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.apprreject.apprrejectlist', {
                "url":      '/apprrejectlist',
                "template": '<apprrejectlist></apprrejectlist>'
            });
    })
    .directive('apprrejectlist', apprRejectListComponent)
    .factory('apprRejectListService', apprRejectListService.factory);

export default apprRejectList;