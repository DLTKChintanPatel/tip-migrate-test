// LINT_TAG 29FF79F7B3EB574C7F4DE824BFBC61F6B574AD8C8F53FC5CA3AA13C6FFF871A0
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

import fracasComponent from './fracas.component';
import fracasDomain from './fracas.domain';
import fracasService from './fracas.svc';

import fracasList from './fracasList/fracasList';
import fracasDetail from './fracasDetail/fracasDetail';

let fracasModule = angular.module( 'app.fracas', [
    'ui.router', 'ui.bootstrap',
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
