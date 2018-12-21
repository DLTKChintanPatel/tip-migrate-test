// LINT_TAG 721059EF8E681FFDDD7ABA2C02A228C3C9FF05C82BCA5CD77CD2427387D7268B
'use strict';
import template from './keyWordQuery.html!text';
import controller from './keyWordQuery.controller';

let keyWordQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default keyWordQueryComponent;
