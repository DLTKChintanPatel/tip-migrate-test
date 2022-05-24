// LINT_TAG 883D160B971A742BB59E5F86C9FEF92AC6CB82AC9B7EA1DB635E1AF9CA58B0BA
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import chClosureService from './chClosure.svc';
import chClosureComponent from './chClosure.component';
// import StandardTextFindForm from '../../common/standardTextFindForm/standardTextFindForm';

let chClosure = angular.module('chclosure', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'zoommemoform'
    // 'standardtextfindform', 'infodrilldownform',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.complainthandling.chclosure', {
                "url":      '/chclosure',
                "template": '<chclosure></chclosure>'
            });
    })
    .directive('chclosure', chClosureComponent)
    .factory('chClosureService', chClosureService.factory);

export default chClosure;