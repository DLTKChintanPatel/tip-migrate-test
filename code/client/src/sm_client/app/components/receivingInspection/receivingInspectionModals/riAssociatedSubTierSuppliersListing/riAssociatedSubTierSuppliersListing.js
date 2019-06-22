// LINT_TAG 95120229979795A3C536F2190E31D68658952DCC2A98D6C1D32E0AA8EDBB7A73
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import RIAssociatedSubTierSuppliersListingComponent from './riAssociatedSubTierSuppliersListing.component';
import RIAssociatedSubTierSuppliersListingService from './riAssociatedSubTierSuppliersListing.svc';

let RIAssociatedSubTierSuppliersListing = angular.module('RIAssociatedSubTierSuppliersListingModal', [
    'ui.router', 'dx', 'ngSanitize', 'app.common'
])
    .directive('riassociatedsubtiersupplierslistingmodal', RIAssociatedSubTierSuppliersListingComponent)
    .factory('RIAssociatedSubTierSuppliersListingService', RIAssociatedSubTierSuppliersListingService.factory);

export default RIAssociatedSubTierSuppliersListing;