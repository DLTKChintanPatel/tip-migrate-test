// LINT_TAG B8029BDCFB70B0532D5CB9B3CD2804775BC7E44081C9042DCCF02FC77CE2B39A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import countryCodeComponent from './countryCode.component';
import 'angular-sanitize';
// import countryCodeQuery from './countryCodeQuery/countryCodeQuery';
// import countryCodeList from './countryCodeList/countryCodeList';
// import countryCodeFormView from './countryCodeFormView/countryCodeFormView';
import countryCodeService from './countryCode.svc';
import countryCodeDomain from './countryCode.domain';
import 'angular-ui-sortable';
import {platformBrowserDynamic} from '@angular/platform-browser-dynamic';
import {downgradeComponent, downgradeModule, UpgradeComponent} from '@angular/upgrade/static';
import {CountryCodeAngularModule} from './countryCodeAngular/countryCodeAngular.module';
import {CountryCodeAngular} from './countryCodeAngular/countryCodeAngular.component';
import {CountryCodeList} from './countryCodeList/countryCodeList.component';
import {CountryCodeQuery} from './countryCodeQuery/countryCodeQuery.component';
import {CountryCodeFormView} from './countryCodeFormView/countryCodeFormView.component';

// The function that will bootstrap the Angular module (when/if necessary).
// (This would be omitted if we provided an `NgModuleFactory` directly.)
// const countryCodeAngularBootstrapFn = (extraProviders: StaticProvider[]) =>
//     platformBrowserDynamic(extraProviders).bootstrapModule(CountryCodeAngularModule);

let countryCode = angular.module('countryCode', [
    'ui.router',
    'ui.bootstrap',
    // countryCodeQuery.name,
    // countryCodeList.name,
    // countryCodeFormView.name,
    // downgradeModule(countryCodeAngularBootstrapFn)
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.countrycode', {
                abstract: true,
                url: '/countrycode',
                template: '<countrycode></countrycode>'
            });
    })
.directive('countrycode', countryCodeComponent)
.directive('countrycodeangular', downgradeComponent({component: CountryCodeAngular}))
.directive('countrycodelist', downgradeComponent({component: CountryCodeList}))
.directive('countrycodequery', downgradeComponent({component: CountryCodeQuery}))
.directive('countrycodeformview', downgradeComponent({component: CountryCodeFormView}))
.factory('countryCodeDomain', countryCodeDomain.factory)
.factory('countryCodeService', countryCodeService.factory)
export default countryCode;