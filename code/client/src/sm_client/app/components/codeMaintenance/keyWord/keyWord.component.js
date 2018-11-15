// LINT_TAG 8AE44C6CBC7D78C36ED3F642A6AED433AC5F38805756CD2D1F2B161577E63C7B
'use strict';
import template from './keyWord.html!text';
import controller from './keyWordState.controller';

let keyWordComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default keyWordComponent;