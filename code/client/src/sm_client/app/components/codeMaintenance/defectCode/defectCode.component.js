// LINT_TAG 3398730E8DF9E5B1940DA00F645442F26D4BC91572D0A911F11A626249E7B5EB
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