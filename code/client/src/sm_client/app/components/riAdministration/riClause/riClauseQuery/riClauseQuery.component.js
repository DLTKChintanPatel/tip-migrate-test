// LINT_TAG 861E7165D390653F0D30736D06E1B1B7D924E300F3F766A98E102454F310F287
'use strict';
import template from './riClauseQuery.html!text';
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
