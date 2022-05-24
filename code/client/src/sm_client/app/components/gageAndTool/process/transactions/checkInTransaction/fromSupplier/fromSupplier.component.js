// LINT_TAG DF1275D544D4B64614DC89B2B2BD2BE25963DBE1AE1D9F2D861206B05025BBC5
'use strict';
import template from './fromSupplier.html-modified.js';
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
