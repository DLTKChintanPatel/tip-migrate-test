// LINT_TAG 4B91027778CD5D36CA64A38BFA2B573F750C9C2686E936B0B4063E84E984896D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import RISkipLotComponent from './RISkipLot.component';
import RISkipLotService from './RISkipLot.svc';
import tipqauicomponent from '../../../common/tipqaui/tipqaUi';

let RISkipLot = angular.module('RISkipLotModal', [
	'ui.router','dx','ngSanitize','app.common',
	tipqauicomponent.name
])
.directive('riskiplotmodal', RISkipLotComponent)
.factory('RISkipLotService', RISkipLotService.factory);

export default RISkipLot;