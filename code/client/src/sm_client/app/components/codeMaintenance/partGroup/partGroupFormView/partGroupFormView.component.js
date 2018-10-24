// LINT_TAG FA9DD59E2A8E124B848655E8B6B5C90F7FE0708047D98F7D255E2E887F4385EA
'use strict';
import template from './partGroupFormView.html!text';
import controller from './partGroupFormView.controller';

let partGroupFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default partGroupFormViewComponent;
