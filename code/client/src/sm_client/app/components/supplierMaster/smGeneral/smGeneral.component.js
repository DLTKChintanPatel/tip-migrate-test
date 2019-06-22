'use strict';
import template from './smGeneral.html!text';
import controller from './smGeneral.controller';

let smGeneralComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default smGeneralComponent;
