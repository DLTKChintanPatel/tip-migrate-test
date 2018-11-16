// LINT_TAG 19F8C40FDE43B725FD0669B24BF6E74F920CF69F108AF3F0C759215E34AB6671
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import RIInitiationComponent from './RIInitiation.component';
import RIInitiationService from './RIInitiation.svc';
import factoryFindForm from '../../../common/factoryFindForm/factoryFindForm';
import locationFindForm from '../../../common/locationFindForm/locationFindForm';
import manufacturerFindForm from '../../../common/manufacturerFindForm/manufacturerFindForm';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';

let RIInitiation = angular.module('RIInitiationModal', [
	'ui.router','dx','ngSanitize','app.common',
	factoryFindForm.name,
	locationFindForm.name,
	manufacturerFindForm.name,
	infoDrilldownForm.name
])
.directive('riinitiationmodal', RIInitiationComponent)
.factory('RIInitiationService', RIInitiationService.factory);

export default RIInitiation;