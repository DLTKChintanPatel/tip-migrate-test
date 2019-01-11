// LINT_TAG 96B8DE39AA9708F3DD481E9BD532BBC76542F6505D6D18BBB9FF9812DCC2046E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import supplierFindForm from '../../common/supplierFindForm/supplierFindForm';

import riFaiComponent from './riFai.component';
import riFaiDomain from './riFai.domain';
import riFaiService from './riFai.svc';

import riFaiQuery from './riFaiQuery/riFaiQuery';
import riFaiList from './riFaiList/riFaiList';
import riFaiInspect from './riFaiInspect/riFaiInspect';

//'warehousefindform',
let riFaiModule = angular.module( 'app.rifai', [
    'ui.router', 'ui.bootstrap', 'partnumberfindform', 'supplierfindform',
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
