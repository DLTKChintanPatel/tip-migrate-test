// LINT_TAG 950511B15ADC8E4DCAF1E187DB47B424C1FC04A4E471491A3A6DF59EFCDCDCB6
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
import StandardTextFindForm from '../../common/standardTextFindForm/standardTextFindForm';


let chClosure = angular.module('chclosure', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'zoommemoform', 'infodrilldownform', 'standardtextfindform'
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