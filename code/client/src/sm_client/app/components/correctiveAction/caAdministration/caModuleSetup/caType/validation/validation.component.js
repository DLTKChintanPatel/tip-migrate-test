// LINT_TAG 9FC318C016AA3D4DBAB8AC22BBEA916E2E21E68F29B5809802220FDDE8B2FFCD
'use strict';
import template from './validation.html-modified.js';
import controller from './validation.controller';

let validationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default validationComponent;
