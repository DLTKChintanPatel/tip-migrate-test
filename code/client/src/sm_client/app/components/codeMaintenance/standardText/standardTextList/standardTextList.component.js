// LINT_TAG 939E621C1A416816A00ED3FD3C0760098DACF9C1BF6EC8009D1877D34277349F
'use strict';
import template from './standardTextList.html!text';
import controller from './standardTextList.controller';

let standardTextListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardTextListComponent;
