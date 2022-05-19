// LINT_TAG F45C3CD5220030FA262E202CEA70532B0A20BAC8B491D24DFA97F81500C03263
'use strict';
import template from './tmPersonnelTypeFormView.html-modified.js';
import controller from './tmPersonnelTypeFormView.controller';

let tmPersonnelTypeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmPersonnelTypeFormViewComponent;
