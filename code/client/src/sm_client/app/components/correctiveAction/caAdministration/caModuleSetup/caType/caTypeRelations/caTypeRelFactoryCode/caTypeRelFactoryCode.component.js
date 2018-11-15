// LINT_TAG 4E220F75635FA099B1BCC96433241B143BE1E34EF60E4D519F15F1419E9F66D8
'use strict';
import template from './caTypeRelFactoryCode.html!text';
import controller from './caTypeRelFactoryCode.controller';

let caTypeRelFactoryCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeRelFactoryCodeComponent;