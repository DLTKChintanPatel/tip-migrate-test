// LINT_TAG 97B1486DB8999758E6056919B310A1C686BA80489B9CF40FB15850D04C2A2DAF
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import maintenanceDetailsComponent from './maintenanceDetails.component';

let maintenanceDetails = angular.module('maintenanceDetailsModal', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable'
])
.directive('maintenancedetails', maintenanceDetailsComponent);

export default maintenanceDetails;