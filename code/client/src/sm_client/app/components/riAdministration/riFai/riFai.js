// LINT_TAG 9C90E4B2AF0A140B00003386BDF02B1F437AB6055E487A5C245E50BC438DCA56
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import supplierFindForm from '../../common/supplierFindForm/supplierFindForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

import riFaiComponent from './riFai.component';
import riFaiDomain from './riFai.domain';
import riFaiService from './riFai.svc';

import riFaiQuery from './riFaiQuery/riFaiQuery';
import riFaiList from './riFaiList/riFaiList';
import riFaiInspect from './riFaiInspect/riFaiInspect';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

//'warehousefindform',
let riFaiModule = angular.module( 'app.rifai', [
    'ui.router', 'ui.bootstrap', 'partnumberfindform', 'supplierfindform', 'infodrilldownform',
    riFaiQuery.name,
    riFaiList.name,
    riFaiInspect.name,
    messageDialogBox.name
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
