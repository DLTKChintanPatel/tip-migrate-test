// LINT_TAG D5C3B6F0326BB453CA10C8B2E7710A2FEB8DE54B04188FF39E99B5F73BD4E778
'use strict';
import template from './caTypeRelCategoryCode.html!text';
import controller from './caTypeRelCategoryCode.controller';

let caTypeRelCategoryCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeRelCategoryCodeComponent;