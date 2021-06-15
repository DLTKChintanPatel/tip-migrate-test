// LINT_TAG 15B3C31F494372602F10C57159584A1C6D3F72E85607090028420FEB927D7FD6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import rskProcessingComponent from './rskProcessing.component';
import rskProcessingService from './rskProcessing.svc';
import ReassigneeFindForm from '../../common/reassigneeFindForm/reassigneeFindForm';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import DataSegmentFindForm from '../../common/dataSegmentFindForm/dataSegmentFindForm';
//import caSupplierRecoveryPopUp from '../caSupplierRecoveryPopUp/caSupplierRecoveryPopUp';

let rskProcessing = angular.module('rskProcessing', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'reassigneefindform', 'zoommemoform', 'infodrilldownform', 'datasegmentfindform'
  //   caSupplierRecoveryPopUp.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riskmanagement.rskprocessing', {
                "url":      '/rskprocessing',
                "template": '<rskprocessing></rskprocessing>'
            });
    })
    .directive('rskprocessing', rskProcessingComponent)
    .factory('rskProcessingService', rskProcessingService.factory);

export default rskProcessing;