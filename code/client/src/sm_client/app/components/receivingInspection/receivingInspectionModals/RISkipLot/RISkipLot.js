// LINT_TAG 7CFF088D3D92168157034D4BF50BC45BF41610E47FA6155852FFAB577554494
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