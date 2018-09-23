// LINT_TAG A89258084A5B7C8E280C7FC944D5232AA670428494F4024DD9A89167C64D0029
'use strict';
import template from './programCodeQuery.html!text';
import controller from './programCodeQuery.controller';

let programCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default programCodeQueryComponent;
