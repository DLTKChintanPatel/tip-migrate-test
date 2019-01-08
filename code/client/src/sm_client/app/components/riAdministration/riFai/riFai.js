// LINT_TAG 7B58202E8F50E71BBF7C16DCD041639DB04F00514FBB6E80B5703FA8CA823B89
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

import riFaiComponent from './riFai.component';
import riFaiDomain from './riFai.domain';
import riFaiService from './riFai.svc';

import riFaiQuery from './riFaiQuery/riFaiQuery';
import riFaiList from './riFaiList/riFaiList';
import riFaiInspect from './riFaiInspect/riFaiInspect';

//'warehousefindform',
let riFaiModule = angular.module( 'app.rifai', [
    'ui.router', 'ui.bootstrap',
    riFaiQuery.name,
    riFaiList.name,
    riFaiInspect.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );
        $stateProvider
            .state( 'app.rifai', {
                "abstract": true,
                "url":      '/rifai',
                "template": '<rifai></rifai>'
            } );
    } )
    .directive( 'rifai', riFaiComponent )
    .factory( 'riFaiService', riFaiService.factory )
    .factory( 'rifaidomain', riFaiDomain.factory );

export default riFaiModule;
