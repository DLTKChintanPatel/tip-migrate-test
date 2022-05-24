'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import tcDetailService from '../tcDetail/tcDetail.svc';
// import tcDetailService from './tcDetail.svc';

// import sfeTcManageIndentureConfig from '../sfeTcManageIndenture/sfeTcManageIndentureConfig/sfeTcManageIndentureConfig'
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import template from '../tcDetail/tcDetail.html-modified.js';
import controller from '../tcDetail/tcDetail.controller';
'zoommemoform'
let traceConfigMassDataEntryComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let traceConfigMassDataEntry = angular.module( 'app.traceconfigmassdataentry', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'zoommemoform'
    // , sfeTcManageIndentureConfig.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.traceconfigmassdataentry', {
                "url":      '/traceconfigmassdataentry',
                "params": {
                    "serialNum": null,
                    "partNumber":   null,
                    "snSetup":      null,
                    "snPwadmin":    null,
                    accessType: null
                },
                "template": '<traceconfigmassdataentry></traceconfigmassdataentry>'
            } );
    } )
    .directive( 'traceconfigmassdataentry', traceConfigMassDataEntryComponent )
    .factory( 'tcDetailService', tcDetailService.factory );

export default traceConfigMassDataEntry;