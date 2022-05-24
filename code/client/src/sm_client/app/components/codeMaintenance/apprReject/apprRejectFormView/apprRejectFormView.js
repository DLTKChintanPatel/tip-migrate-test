// LINT_TAG 95CB14813818C8A58DD2917B3C5D99AB88224D604B79929DFD1B1A129F8938F8
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import apprRejectFormViewComponent from './apprRejectFormView.component';
import apprRejectFormViewService from './apprRejectFormView.svc';

let apprRejectFormView = angular.module('apprRejectFormView', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.apprreject.apprrejectformview', {
                "url":      '/apprrejectformview',
                "template": '<apprrejectformview></apprrejectformview>'
            });
    })
    .directive('apprrejectformview', apprRejectFormViewComponent)
    .factory('apprRejectFormViewService', apprRejectFormViewService.factory);

export default apprRejectFormView;