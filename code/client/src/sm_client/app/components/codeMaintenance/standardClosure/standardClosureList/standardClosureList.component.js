// LINT_TAG 7951D50C1C9466BE8EF8D83E37DC6CEEA7DB269A842A1CB7091B8164B6BB8B7B
'use strict';
import template from './standardClosureList.html!text';
import controller from './standardClosureList.controller';

let standardClosureListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardClosureListComponent;
