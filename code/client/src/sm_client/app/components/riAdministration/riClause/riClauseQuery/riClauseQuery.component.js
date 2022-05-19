// LINT_TAG DE3913CF6D089D247DE48DFDEA3589C0B64924C0B68720B2E7EAD03589946E1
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
