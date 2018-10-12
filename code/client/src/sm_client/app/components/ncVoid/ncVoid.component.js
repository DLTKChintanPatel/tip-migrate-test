'use strict';
import template from './ncVoid.html!text';
import controller from './ncVoid.controller';

let ncVoidComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncVoidComponent;