// LINT_TAG 3383AB9259DABFF70E0FC40DF5BC09C423938532D1636E8C2E314E3F03BABF48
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