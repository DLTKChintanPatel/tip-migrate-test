// LINT_TAG 8BD1B4DE92FB7B95A1BD4A8E363176700A0E9977AA9EE7F1A74A822C0D8CE82
'use strict';
import template from './partGroupQuery.html!text';
import controller from './partGroupQuery.controller';

let partGroupQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default partGroupQueryComponent;
