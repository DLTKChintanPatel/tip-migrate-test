// LINT_TAG F6ED692B28ADB44F79419F2D45E14B3D9F2B6336F35C8A7AD76F3F61AB7675BB
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
