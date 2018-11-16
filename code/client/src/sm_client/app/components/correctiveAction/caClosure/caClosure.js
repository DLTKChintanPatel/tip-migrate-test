// LINT_TAG AD5C1F5444C95FE264FC0FF9D34CCAEFD72DC51C984DB3BD5A23AB3CD2955927
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import caClosureComponent from './caClosure.component';
import caClosureService from './caClosure.svc';
import ReassigneeFindForm from '../../common/reassigneeFindForm/reassigneeFindForm';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import DataSegmentFindForm from './../../common/dataSegmentFindForm/dataSegmentFindForm';

let caClosure = angular.module('caClosure', [
	'ui.router','dx','ngSanitize','app.common', 'grid','reassigneefindform', 'zoommemoform', 'infodrilldownform', 'datasegmentfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.correctiveaction.caclosure', {
                url: '/caclosure',
                template: '<caclosure></caclosure>'
            });
    })
.directive('caclosure', caClosureComponent)
.factory('caClosureService', caClosureService.factory);

export default caClosure;