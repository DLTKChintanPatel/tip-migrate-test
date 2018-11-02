// LINT_TAG EA67B7144C2028994BF92673F9AF9B1D69A07C9D9BD52ADC86E35370B180A8C8
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import partGroupFormViewComponent from './partGroupFormView.component';
import partGroupFormViewService from './partGroupFormView.svc';

let partGroupFormView = angular.module('partGroupFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.partgroup.partgroupformview', {
                url: '/partgroupformview',
                template: '<partgroupformview></partgroupformview>'
            });
    })
.directive('partgroupformview', partGroupFormViewComponent)
.factory('partGroupFormViewService', partGroupFormViewService.factory);

export default partGroupFormView;
