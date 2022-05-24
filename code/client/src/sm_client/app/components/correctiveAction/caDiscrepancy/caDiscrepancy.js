// LINT_TAG 15B3C31F494372602F10C57159584A1C6D3F72E85607090028420FEB927D7FD6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import caDiscrepancyComponent from './caDiscrepancy.component';
import caDiscrepancyService from './caDiscrepancy.svc';
import ReassigneeFindForm from '../../common/reassigneeFindForm/reassigneeFindForm';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import DataSegmentFindForm from './../../common/dataSegmentFindForm/dataSegmentFindForm';
import ca6mPopUp from '../ca6mPopUp/ca6mPopUp';
import caSupplierRecoveryPopUp from '../caSupplierRecoveryPopUp/caSupplierRecoveryPopUp';

let caDiscrepancy = angular.module('caDiscrepancy', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'reassigneefindform', 'zoommemoform', 'infodrilldownform', 'datasegmentfindform',
    ca6mPopUp.name, caSupplierRecoveryPopUp.name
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