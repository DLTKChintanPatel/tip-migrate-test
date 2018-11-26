// LINT_TAG 708EC4E7584529B304E9E16AF2AAE205D56EEB0C712E875040F738A528FA62F5
'use strict';
import template from './dmTaskCodeQuery.html!text';
import controller from './dmTaskCodeQuery.controller';

let dmTaskCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmTaskCodeQueryComponent;
