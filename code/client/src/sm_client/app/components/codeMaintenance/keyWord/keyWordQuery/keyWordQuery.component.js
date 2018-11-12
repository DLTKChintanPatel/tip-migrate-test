// LINT_TAG 3F4C1A1F7A03D23AF01F87B104A7DF5B980320D6BD39446163520E9564A285CA
'use strict';
import template from './keyWordQuery.html!text';
import controller from './keyWordQuery.controller';

let keyWordQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default keyWordQueryComponent;
