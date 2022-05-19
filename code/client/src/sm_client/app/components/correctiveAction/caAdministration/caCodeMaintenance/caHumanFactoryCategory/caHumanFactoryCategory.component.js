// LINT_TAG 1A28A517843D1759BB37348C1C01DE17F1AFC24A2D2B8A4E336B65EC7FDBF772
'use strict';
import template from './caHumanFactoryCategory.html-modified.js';
import controller from './caHumanFactoryCategoryState.controller';

let caHumanFactoryCategoryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caHumanFactoryCategoryComponent;