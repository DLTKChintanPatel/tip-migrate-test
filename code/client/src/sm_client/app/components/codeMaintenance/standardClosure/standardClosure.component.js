// LINT_TAG 8C397A6D8AFE14FD8C6B639C57C7BF8F4060DE90175DF1387613CBF9BEB7FAF6
'use strict';
import template from './standardClosure.html!text';
import controller from './standardClosure.controller';

let standardClosureComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardClosureComponent;