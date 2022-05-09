// LINT_TAG BFA35A34AB51E86ECA0FB512EE7B19E6A3CC230CD898EEC51C2D4BA97480C974
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import itemMasterAlternatePartsComponent from './itemMasterAlternateParts.component';
import itemMasterAlternatePartsService from './itemMasterAlternateParts.svc';


let itemMasterAlternateParts = angular.module('itemMasterAlternateParts', [
    'ui.router','dx','ngSanitize','app.common', 'grid','operationfindform','processcodefindform',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.itemmaster.itemmasteralternateparts', {
                url: '/itemmasteralternateparts',
                template: '<itemmasteralternateparts></itemmasteralternateparts>',
            });
    })
.directive('itemmasteralternateparts', itemMasterAlternatePartsComponent)
.factory('itemMasterAlternatePartsService', itemMasterAlternatePartsService.factory);

export default itemMasterAlternateParts;