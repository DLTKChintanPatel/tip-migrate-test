// LINT_TAG A7935C4B61E9A9F44207541BBFEBDE97A271C2140884FA43A69DA0EF5F19C4CA
'use strict';

import template from './riClauseQuery.html-modified.js';
import controller from './riClauseQuery.controller';

let riClauseQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riClauseQueryComponent;
