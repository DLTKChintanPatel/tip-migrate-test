'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import tmPersonnelClassComponent from './tmPersonnelClass.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import tmPersonnelClassService from './tmPersonnelClass.svc';
import tmPersonnelClassQuery from './tmPersonnelClassQuery/tmPersonnelClassQuery';
import tmPersonnelClassList from './tmPersonnelClassList/tmPersonnelClassList';
import tmPersonnelClassFormView from './tmPersonnelClassFormView/tmPersonnelClassFormView';
import tmPersonnelClassDomain from './tmPersonnelClass.domain';

import 'angular-ui-sortable';

let tmPersonnelClass = angular.module('tmpersonnelclass', [
    'ui.router',
    'ui.bootstrap',
    tmPersonnelClassQuery.name,
    tmPersonnelClassList.name,
    tmPersonnelClassFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider 
            .state('app.trainingmanagement.tmpersonnelclass', {
                abstract: false,
                url: '/tmpersonnelclass',
                params: {
                    accessType: null,
                },
                template: '<tmpersonnelclass></tmpersonnelclass>'
            });
    })
.directive('tmpersonnelclass', tmPersonnelClassComponent)
.factory('tmpersonnelclassdomain', tmPersonnelClassDomain.factory)
.factory('tmpersonnelclassservice', tmPersonnelClassService.factory)
export default tmPersonnelClass;