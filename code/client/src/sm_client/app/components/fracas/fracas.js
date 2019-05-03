// LINT_TAG 1C3F852F82AE433BDE2D629E216236340670A4D876465DDACBBD3637B079AF32
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import messageDialogBox from '../messageDialogBox/messageDialogBox';

import fracasComponent from './fracas.component';
import fracasDomain from './fracas.domain';
import fracasService from './fracas.svc';

import fracasList from './fracasList/fracasList';
import fracasDetail from './fracasDetail/fracasDetail';

let fracasModule = angular.module( 'app.fracas', [
    'dx', 'ngSanitize', 'app.common',
    'ui.router',
    'ui.bootstrap',
    messageDialogBox.name,
    fracasList.name,
    fracasDetail.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );
        $stateProvider
            .state( 'app.fracas', {
                "abstract": true,
                "url":      '/fracas',
                "template": '<fracas></fracas>'
            } );
    } )
    .directive( 'fracas', fracasComponent )
    .factory( 'fracasService', fracasService.factory )
    .factory( 'fracasDomain', fracasDomain.factory );

export default fracasModule;
