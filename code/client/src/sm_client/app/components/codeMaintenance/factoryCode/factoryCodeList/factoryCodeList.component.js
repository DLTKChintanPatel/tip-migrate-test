// LINT_TAG 9655D563BB89C85387C1AC1CBA7A644AE38289A8AF60C01B82D5EDA8767B7FE2
'use strict';
import template from './factoryCodeList.html!text';
import controller from './factoryCodeList.controller';

let factoryCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default factoryCodeListComponent;
