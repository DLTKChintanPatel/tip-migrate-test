// LINT_TAG D3BBBEA3435B839806E50C314E402A003C6937BE4220DBDC40EE402A1C70E5DC
'use strict';
import template from './riPriorityByPoLineNumberQuery.html-modified.js';
import controller from './riPriorityByPoLineNumberQuery.controller';

let riPriorityByPoLineNumberQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByPoLineNumberQueryComponent;
