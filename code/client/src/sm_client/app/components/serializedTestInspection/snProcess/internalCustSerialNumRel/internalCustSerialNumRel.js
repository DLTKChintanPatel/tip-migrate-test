// LINT_TAG AD176637E0DEEF4F1F0C71801F0DF5B5F03939D586815C8C7445C6B6F3903E1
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
import messageDialogBox from '../../../messageDialogBox/messageDialogBox';

let internalCustSerialNumRel = angular.module( 'app.internalcustserialnumrel', [
    'ui.router',
    'ui.bootstrap',
    internalCustSerialNumRelQuery.name,
    internalCustSerialNumRelList.name,
    internalCustSerialNumRelFormView.name,
    messageDialogBox.name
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
