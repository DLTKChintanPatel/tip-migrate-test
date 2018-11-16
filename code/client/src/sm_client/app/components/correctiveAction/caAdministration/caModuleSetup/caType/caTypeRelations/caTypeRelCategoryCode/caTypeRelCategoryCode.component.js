// LINT_TAG 670022E98D8AC2A15A4154344B03171DB02497AC0507FBB55F0B4E1A8BF116E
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