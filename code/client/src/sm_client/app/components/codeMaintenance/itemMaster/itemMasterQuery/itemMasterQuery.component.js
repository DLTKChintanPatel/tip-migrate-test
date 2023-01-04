// LINT_TAG DB9C8766310C8C1B275D9345A762CDC5B767209979D9FB47A28E3EF66CE8D708
'use strict';
import template from './itemMasterQuery.html-modified.js';
import controller from './itemMasterQuery.controller';

let itemMasterQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default itemMasterQueryComponent;
