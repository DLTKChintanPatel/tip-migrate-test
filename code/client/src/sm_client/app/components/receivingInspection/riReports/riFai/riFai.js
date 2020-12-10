// LINT_TAG D970C4C398EFD5130A0C7470E574E58B3B1010957F432344B23332A5BE6BD928
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';

import RiFaiComponent from './riFai.component';
import RiFaiService from './riFai.svc';
import RiFaiDomain from './riFai.domain';

import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import ManufacturerFindForm from '../../../common/manufacturerFindForm/manufacturerFindForm';
import SupplierFindForm from '../../../common/supplierFindForm/supplierFindForm';
import messageDialogboxService from '../../../../components/messageDialogBox/messageDialogBox';

let riFai = angular.module('app.rifai', [
    'ui.router', 'ngSanitize', 'app.common', 'partnumberfindform', 'manufacturerfindform', 'supplierfindform', messageDialogboxService.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rifai', {
                "abstract": false,
                "url":      '/rifai',
                "template": '<rifai></rifai>'
            });
    })
    .directive('rifai', RiFaiComponent)
    .factory('riFaiService', RiFaiService.factory)
    .factory('riFaiDomain', RiFaiDomain.factory);

export default riFai;