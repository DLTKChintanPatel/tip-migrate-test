// LINT_TAG B49A2ED13082F7A57C64016F5C0B1A066AC089F00D3DF9243DE32C7D660A1CA9
'use strict';
import template from './tmTrainingTypeQuery.html!text';
import controller from './tmTrainingTypeQuery.controller';

let tmTrainingTypeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmTrainingTypeQueryComponent;
