// LINT_TAG B120B9A83057752D9804A508FA6A6A24EA1CD58AA51076D6108E258E99BA3A99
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
import tipqauicomponent from '../../../common/tipqaui/tipqaUi';

let RIInitiation = angular.module('RIInitiationModal', [
	'ui.router','dx','ngSanitize','app.common',
	factoryFindForm.name,
	locationFindForm.name,
	manufacturerFindForm.name,
	infoDrilldownForm.name,
	tipqauicomponent.name
])
.directive('riinitiationmodal', RIInitiationComponent)
.factory('RIInitiationService', RIInitiationService.factory);

export default RIInitiation;