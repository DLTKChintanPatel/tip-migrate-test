// LINT_TAG E1A1546DD928B0EC21712C3C57C23DB9F32C1AA392E91A3C05C4DF8A5C7C94FB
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