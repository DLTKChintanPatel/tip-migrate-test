'use strict';

import template from './ncClosure.html!text';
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
