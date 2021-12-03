// LINT_TAG D1B0AB451BC1C977760751DFD33877A7B422F875512A9BABDDDB98887AE58482
'use strict';

import angular from "github:angular/bower-angular@1.8.2";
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
