// LINT_TAG 1F5CBB7D19F319795E52F2FA4DA30494E8BDB5CE09DAA9164BEA184D385EDB9D
'use strict';
import template from './taskCodeFormView.html!text';
import controller from './taskCodeFormView.controller';

let taskCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default taskCodeFormViewComponent;
