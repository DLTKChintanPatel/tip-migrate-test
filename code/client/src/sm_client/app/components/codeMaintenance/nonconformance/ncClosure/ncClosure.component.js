// LINT_TAG C677CDE39FE0FE815692B6513DA8AD8F969EBFD144968D52B6C16B0008EE532C
'use strict';
import template from './ncClosure.html!text';
import controller from './ncClosure.controller';

let ncClosureComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncClosureComponent;