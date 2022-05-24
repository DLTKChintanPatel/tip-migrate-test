'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';

import faiComponent from './fai.component';
import faiDomain from './fai.domain';
import faiService from './fai.svc';

import faiQuery from './faiQuery/faiQuery';
import faiList from './faiList/faiList';
import faiInspect from './faiInspect/faiInspect';

//'warehousefindform',
let faiModule = angular.module( 'app.fai', [
    'ui.router', 'ui.bootstrap',
    faiQuery.name,
    faiList.name,
    faiInspect.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );
        $stateProvider
            .state( 'app.fai', {
                "abstract": true,
                "url":      '/fai',
                "template": '<fai></fai>'
            } );
    } )
    .directive( 'fai', faiComponent )
    .factory( 'faiservice', faiService.factory )
    .factory( 'faidomain', faiDomain.factory );

export default faiModule;
