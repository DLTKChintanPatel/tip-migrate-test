// LINT_TAG 64C21270E57EFFB6836A0AFD75C90EAAF81B2827553E7A18B03CAA67DCAF9C7B
'use strict';
import template from './partGroupQuery.html!text';
import controller from './partGroupQuery.controller';

let partGroupQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default partGroupQueryComponent;
