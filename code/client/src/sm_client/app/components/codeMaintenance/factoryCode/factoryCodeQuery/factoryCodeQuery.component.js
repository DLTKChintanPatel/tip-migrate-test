// LINT_TAG 2FFA0BD2C7A7B3E086EAED2594B881425DE654320D2C266970C6CEB8C604680B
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
