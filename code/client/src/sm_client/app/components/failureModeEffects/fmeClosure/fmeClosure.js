// LINT_TAG A16C18B61032BC88DDAC4F2990BE3AF3CCC62D4256C18C0A79262EBDAB9BEE01
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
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
            .state('app.advproductquality.fmeclosure', {
                "url":      '/fmeclosure',
                "template": '<fmeclosure></fmeclosure>'
            });
    })
    .directive('fmeclosure', fmeClosureComponent)
    .factory('fmeClosureService', fmeClosureService.factory);

export default fmeClosure;