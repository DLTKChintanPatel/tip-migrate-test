// LINT_TAG 3857526F04F8DFDC943E8C6310734B62515284C97AE99E998C8F5AB0E506DE3E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import cmClosureComponent from './cmClosure.component';
import cmClosureService from './cmClosure.svc';
import ReassigneeFindForm from '../../common/reassigneeFindForm/reassigneeFindForm';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import DataSegmentFindForm from './../../common/dataSegmentFindForm/dataSegmentFindForm';

let cmClosure = angular.module('cmClosure', [
    'ui.router', 'dx', 'ngSanitize', 'app.common',
    ReassigneeFindForm.name,
    ZoomMemoForm.name,
    infoDrilldownForm.name,
    DataSegmentFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.changemanagement.cmclosure', {
                "url":      '/cmclosure',
                "template": '<cmclosure></cmclosure>'
            });
    })
    .directive('cmclosure', cmClosureComponent)
    .factory('cmClosureService', cmClosureService.factory);

export default cmClosure;