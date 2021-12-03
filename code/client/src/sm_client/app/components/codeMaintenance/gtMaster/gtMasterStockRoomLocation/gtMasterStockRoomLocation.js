// LINT_TAG A4785B70045A85AC8C25F24E16147C4C503C05152E26874E028569CB615BDB33
'use strict';

import angular from "github:angular/bower-angular@1.6.4";
import gtMasterStockRoomLocationService from './gtMasterStockRoomLocation.svc';
import gtMasterStockRoomLocationComponent from './gtMasterStockRoomLocation.component';

let gtMasterStockRoomLocation = angular.module('gtmasterstockroomlocation', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtmaster.gtmasterstockroomlocation', {
                "url":      '/gtmasterstockroomlocation',
                "template": '<gtmasterstockroomlocation></gtmasterstockroomlocation>'
            });
    })
    .directive('gtmasterstockroomlocation', gtMasterStockRoomLocationComponent)
    .factory('gtMasterStockRoomLocationService', gtMasterStockRoomLocationService.factory);

export default gtMasterStockRoomLocation;
