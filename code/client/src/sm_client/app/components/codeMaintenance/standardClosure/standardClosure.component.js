// LINT_TAG 1ADBCC92121DA261A228082330F800A33F60ECB24E968A9400CCF06BD9B4826F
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