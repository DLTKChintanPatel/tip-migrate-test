// LINT_TAG 601723A9AD705D082DD462547FACE0DD00E94ACF64B040F71987D2A622AFD787
'use strict';
import template from './dmCategory.html!text';
import controller from './dmCategoryState.controller';

let dmCategoryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmCategoryComponent;