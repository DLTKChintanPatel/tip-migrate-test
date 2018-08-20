'use strict';
import template from './chartWizard.html!text';
import controller from './chartWizard.controller';

let chartWizardComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chartWizardComponent;
