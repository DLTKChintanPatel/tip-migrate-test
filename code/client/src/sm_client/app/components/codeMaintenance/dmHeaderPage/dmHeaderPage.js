// LINT_TAG 1D1E38E9C5FD8EB19D8FECB14EA7032B727D26CFD6180FF54F889E30D40F362C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import dmHeaderPageComponent from './dmHeaderPage.component';
import 'angular-sanitize';
import dmHeaderPageService from './dmHeaderPage.svc';
import dmHeaderPageBody from './dmHeaderPageBody/dmHeaderPageBody';
import dmHeaderPageList from './dmHeaderPageList/dmHeaderPageList';
import dmHeaderPageGeneral from './dmHeaderPageGeneral/dmHeaderPageGeneral';
import dmHeaderPageDomain from './dmHeaderPage.domain';
import messageDialogBox from '../../../components/messageDialogBox/messageDialogBox';

import 'angular-ui-sortable';

let dmHeaderPage = angular.module('app.dmheaderpage', [
    'ui.router',
    'ui.bootstrap',
    dmHeaderPageBody.name,
    dmHeaderPageList.name,
    dmHeaderPageGeneral.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.dmheaderpage', {
                abstract: false,
                url: '/dmheaderpage',
                params: {
                    accessType: null,
                },
                template: '<dmheaderpage></dmheaderpage>'
            });
    })
    .directive('dmheaderpage', dmHeaderPageComponent)
    .factory('dmHeaderPageDomain', dmHeaderPageDomain.factory)
    .factory('dmHeaderPageService', dmHeaderPageService.factory);
export default dmHeaderPage;
