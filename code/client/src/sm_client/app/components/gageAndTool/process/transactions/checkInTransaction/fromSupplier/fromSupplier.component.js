// LINT_TAG 1F0F46FA70F4029B7762A8820426E4EBBCE8F46719B97465C0CDCA5753A82FD2
'use strict';
import template from './fromSupplier.html!text';
import controller from './fromSupplier.controller';

let fromSupplierComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default fromSupplierComponent;
