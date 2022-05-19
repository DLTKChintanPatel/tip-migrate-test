// LINT_TAG 69D363F871662A0EABF2C78BF3C5217424A0914F90E0F05475BB8D2C3A61C479
'use strict';
import template from './caHumanFactoryCategoryList.html-modified.js';
import controller from './caHumanFactoryCategoryList.controller';

let caHumanFactoryCategoryListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caHumanFactoryCategoryListComponent;
