// LINT_TAG D30B3D7976772E2E6984CB96BEFCAD9617ABC811F7B156BBBC5FDE5FE8C51DFC
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import rskClosureComponent from './rskClosure.component';
import rskClosureService from './rskClosure.svc';
import ReassigneeFindForm from '../../common/reassigneeFindForm/reassigneeFindForm';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import DataSegmentFindForm from '../../common/dataSegmentFindForm/dataSegmentFindForm';

let rskClosure = angular.module('rskClosure', [
	'ui.router','dx','ngSanitize','app.common', 'grid','reassigneefindform', 'zoommemoform', 'infodrilldownform', 'datasegmentfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riskmanagement.rskclosure', {
                url: '/rskclosure',
                template: '<rskclosure></rskclosure>'
            });
    })
.directive('rskclosure', rskClosureComponent)
.factory('rskClosureService', rskClosureService.factory);

export default rskClosure;