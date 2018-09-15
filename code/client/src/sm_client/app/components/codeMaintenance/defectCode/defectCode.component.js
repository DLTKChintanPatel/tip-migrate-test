// LINT_TAG 5A9DD1959972755B3BCB1EB4B71D623727244CCF714EACA60453C85513521D38
'use strict';
import template from './defectCode.html!text';
import controller from './defectCode.controller';

let defectCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defectCodeComponent;