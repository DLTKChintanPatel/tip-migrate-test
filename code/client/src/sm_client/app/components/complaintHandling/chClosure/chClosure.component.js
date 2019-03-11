'use strict';
import template from './chClosure.html!text';
import controller from './chClosure.controller';

let chClosureComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chClosureComponent;