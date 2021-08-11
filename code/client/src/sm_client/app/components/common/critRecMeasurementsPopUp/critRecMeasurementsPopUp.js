// LINT_TAG 11C75F9C591F0F22754B563C58CECA59DFBA9F510EA315E384D761EA7EAF861A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import critRecMeasurementsPopUpComponent from './critRecMeasurementsPopUp.component';

let critRecMeasurementsPopUpModule = angular.module('tipcritrecmeasurementspopup', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
    .directive('tipcritrecmeasurementspopup', critRecMeasurementsPopUpComponent);

export default critRecMeasurementsPopUpModule;