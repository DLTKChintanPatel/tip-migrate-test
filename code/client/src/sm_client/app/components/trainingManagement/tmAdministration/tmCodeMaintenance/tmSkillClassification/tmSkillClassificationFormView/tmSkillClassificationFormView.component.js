// LINT_TAG 5BB56541173B94719DE2F3EC2F2C95039567C16DDCDAFD988809D49EFF8C8D6F
'use strict';
import template from './tmSkillClassificationFormView.html-modified.js';
import controller from './tmSkillClassificationFormView.controller';

let tmSkillClassificationFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmSkillClassificationFormViewComponent;
