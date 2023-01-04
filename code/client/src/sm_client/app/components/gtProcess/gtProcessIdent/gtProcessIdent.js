// LINT_TAG AA30B87F4C4ADB4769227D233307FED9969164859D5E193964AED14569AA0BC9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import gtProcessIdentComponent from './gtProcessIdent.component';
import gtProcessIdentService from './gtProcessIdent.svc';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';  

let gtProcessIdent = angular.module('gtprocessident', [
	'ui.router','dx','ngSanitize','app.common', 'grid', ZoomMemoForm.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtprocess.gtprocessident', {
                url: '/gtprocessident',
                template: '<gtprocessident></gtprocessident>'
            });
    })
.directive('gtprocessident', gtProcessIdentComponent)
.factory('gtProcessIdentService', gtProcessIdentService.factory);

export default gtProcessIdent;