// LINT_TAG 51D46B1C05537B93ACE40B3E80B0C9341E4CBF4122506E9AA8C686A96BF1D1A6
'use strict';
import template from './factoryCodeQuery.html!text';
import controller from './factoryCodeQuery.controller';

let factoryCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default factoryCodeQueryComponent;
