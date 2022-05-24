// LINT_TAG EA8CB0F29FE827B442852B939F5C9996A5ECF4F745A90D02D09C0AC0E4105E3F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import fmeClosureComponent from './fmeClosure.component';
import fmeClosureService from './fmeClosure.svc';
import ReassigneeFindForm from '../../common/reassigneeFindForm/reassigneeFindForm';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import DataSegmentFindForm from '../../common/dataSegmentFindForm/dataSegmentFindForm';

let fmeClosure = angular.module('fmeClosure', [
    'ui.router', 'dx', 'ngSanitize', 'app.common',
    ReassigneeFindForm.name,
    ZoomMemoForm.name,
    infoDrilldownForm.name,
    DataSegmentFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.failuremodeeffects.fmeclosure', {
                "url":      '/fmeclosure',
                "template": '<fmeclosure></fmeclosure>'
            });
    })
    .directive('fmeclosure', fmeClosureComponent)
    .factory('fmeClosureService', fmeClosureService.factory);

export default fmeClosure;