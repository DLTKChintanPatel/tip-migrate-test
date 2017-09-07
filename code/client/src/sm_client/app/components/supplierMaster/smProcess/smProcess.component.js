'use strict';
import template from './smProcess.html!text';
import controller from './smProcess.controller';

let smProcessComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default smProcessComponent;
