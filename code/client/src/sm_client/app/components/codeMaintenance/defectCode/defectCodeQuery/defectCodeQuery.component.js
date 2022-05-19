// LINT_TAG 67DC4962969FBE355EC0B14B51DE8E570ECF1E3255EE09FB4C3669BA0309145C
'use strict';
import template from './defectCodeQuery.html-modified.js';
import controller from './defectCodeQuery.controller';

let defectCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defectCodeQueryComponent;
