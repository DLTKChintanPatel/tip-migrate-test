// LINT_TAG 2A32F04785217F196399891656A28966B4984898C9F8FFADB1C2CD0F5686A2C4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import chClosureService from './chClosure.svc';
import chClosureComponent from './chClosure.component';

let chClosure = angular.module('chclosure', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'zoommemoform', 'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.complainthandling.chclosure', {
                url: '/chclosure',
                template: '<chclosure></chclosure>'
            });
    })
.directive('chclosure', chClosureComponent)
.factory('chClosureService', chClosureService.factory);

export default chClosure;