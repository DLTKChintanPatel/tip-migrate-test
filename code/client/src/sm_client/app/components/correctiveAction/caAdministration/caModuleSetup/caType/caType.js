// LINT_TAG A9099B0A412062EF2CF1C56E3412CC359A47DC1C92D2CCC12BD8A17ADAC063F1
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-ui-sortable';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import caTypeComponent from './caType.component';
import caTypeService from './caType.svc';
import caTypeDomain from './caType.domain';
import caTypeList from './caTypeList/caTypeList';
import activation from './activation/activation';
import integration from './integration/integration';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';

let caType = angular.module('app.caType', [
        'ui.router',
        'ui.bootstrap',
        caTypeList.name,
        activation.name,
        integration.name,
        messageDialogBox.name
    ])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.catype', {
                abstract: true,
                url: '/catype',
                template: '<catype></catype>'
            });
    })
    .directive('catype', caTypeComponent)
    .factory('caTypeDomain', caTypeDomain.factory)
    .factory('caTypeService', caTypeService.factory)
    
export default caType;