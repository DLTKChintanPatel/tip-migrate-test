'use strict';
import template from './smPNCerts.html!text';
import controller from './smPNCerts.controller';

let smPNCertsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default smPNCertsComponent;
