// LINT_TAG D6E3F78E098AFDD4B75EA1DA54824FB6E3A65C326860AEF91ABCB609896DE2D4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import caDiscrepancyComponent from './caDiscrepancy.component';
import caDiscrepancyService from './caDiscrepancy.svc';
import ReassigneeFindForm from '../../common/reassigneeFindForm/reassigneeFindForm';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import DataSegmentFindForm from './../../common/dataSegmentFindForm/dataSegmentFindForm';
import ca6mPopUp from '../ca6mPopUp/ca6mPopUp';

let caDiscrepancy = angular.module('caDiscrepancy', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'reassigneefindform', 'zoommemoform', 'infodrilldownform', 'datasegmentfindform',
    ca6mPopUp.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.correctiveaction.cadiscrepancy', {
                "url":      '/cadiscrepancy',
                "template": '<cadiscrepancy></cadiscrepancy>'
            });
    })
    .directive('cadiscrepancy', caDiscrepancyComponent)
    .factory('caDiscrepancyService', caDiscrepancyService.factory);

export default caDiscrepancy;