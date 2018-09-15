// LINT_TAG 4847106B57B3A4AA517D3BFB65D1BCC1D1A0CE7EC94DA98B08BCEEB9BEF93FA7
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import menuItemAccessDetailsComponent from './menuItemAccessDetails.component';
import menuItemAccessDetailsService from './menuItemAccessDetails.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import 'angular-ui-sortable';
// import Grid from '../../grid/grid';

let menuItemAccessDetails = angular.module('menuItemAccessDetails', [
        'ui.router',
        'ui.bootstrap',
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.menuitemaccess.menuitemaccessdetails', {
                url: '/menuitemaccessdetails',
                abstract: false,
                template: '<menuitemaccessdetails></menuitemaccessdetails>'
            });
    })
    .directive('menuitemaccessdetails', menuItemAccessDetailsComponent)
    .factory('menuItemAccessDetailsService', menuItemAccessDetailsService.factory);

export default menuItemAccessDetails;