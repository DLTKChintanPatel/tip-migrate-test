// LINT_TAG FC7D17BD73BA6271AF8F94376BC98421306A31461F460A9712F064583740F51C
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
    'ui.bootstrap', 'dx',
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
