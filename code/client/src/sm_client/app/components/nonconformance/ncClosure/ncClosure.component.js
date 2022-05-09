'use strict';
import template from './ncClosure.html';
import controller from './ncClosure.controller';

let ncClosureComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncClosureComponent;