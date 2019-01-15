// LINT_TAG 88A978D232EADBA25FACE6E2089673DF1584D75FDE8D807993EECF849914FBFE
'use strict';
import template from './environmentQuery.html!text';
import controller from './environmentQuery.controller';

let environmentQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default environmentQueryComponent;
