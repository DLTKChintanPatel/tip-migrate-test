// LINT_TAG 715F733AA007C28A8BB0C030F9A8C4553501E2DCA557392D0CAE02E0248EB96B
'use strict';
import template from './factoryCode.html-modified.js';
import controller from './factoryCode.controller';

let factoryCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default factoryCodeComponent;
