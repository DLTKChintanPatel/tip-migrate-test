// LINT_TAG 1A28A517843D1759BB37348C1C01DE17F1AFC24A2D2B8A4E336B65EC7FDBF772
'use strict';
import template from './caCategory.html!text';
import controller from './caCategoryState.controller';

let caCategoryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caCategoryComponent;