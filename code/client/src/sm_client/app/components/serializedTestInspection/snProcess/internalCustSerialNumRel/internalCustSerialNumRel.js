// LINT_TAG 2406C76EBF942FF1AEEE5CB5909513F11BFB0F087446D6976F16084061CFE932
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import internalCustSerialNumRelComponent from './internalCustSerialNumRel.component.js';
import internalCustSerialNumRelDomain from './internalCustSerialNumRel.domain.js';
import internalCustSerialNumRelService from './internalCustSerialNumRel.svc.js';
import 'angular-ui-sortable';
import internalCustSerialNumRelQuery from './internalCustSerialNumRelQuery/internalCustSerialNumRelQuery.js';
import internalCustSerialNumRelList from './internalCustSerialNumRelList/internalCustSerialNumRelList.js';
import internalCustSerialNumRelFormView from './internalCustSerialNumRelFormView/internalCustSerialNumRelFormView.js';


let internalCustSerialNumRel = angular.module( 'app.internalcustserialnumrel', [
    'ui.router',
    'ui.bootstrap',
    internalCustSerialNumRelQuery.name,
    internalCustSerialNumRelList.name,
    internalCustSerialNumRelFormView.name,
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.internalcustserialnumrel', {
                "abstract": true,
                "url":      '/internalcustserialnumrel',
                "template": '<internalcustserialnumrel></internalcustserialnumrel>'
            } );
    } )
    .directive( 'internalcustserialnumrel', internalCustSerialNumRelComponent )
    .factory( 'internalcustserialnumreldomain', internalCustSerialNumRelDomain.factory )
    .factory( 'internalcustserialnumrelservice', internalCustSerialNumRelService.factory );
export default internalCustSerialNumRel;
