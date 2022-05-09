// LINT_TAG 3857526F04F8DFDC943E8C6310734B62515284C97AE99E998C8F5AB0E506DE3E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import apqClosureComponent from './apqClosure.component';
import apqClosureService from './apqClosure.svc';
import ReassigneeFindForm from '../../common/reassigneeFindForm/reassigneeFindForm';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import DataSegmentFindForm from './../../common/dataSegmentFindForm/dataSegmentFindForm';

let apqClosure = angular.module('apqClosure', [
    'ui.router', 'dx', 'ngSanitize', 'app.common',
    ReassigneeFindForm.name,
    ZoomMemoForm.name,
    infoDrilldownForm.name,
    DataSegmentFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.advproductquality.apqclosure', {
                "url":      '/apqclosure',
                "template": '<apqclosure></apqclosure>'
            });
    })
    .directive('apqclosure', apqClosureComponent)
    .factory('apqClosureService', apqClosureService.factory);

export default apqClosure;