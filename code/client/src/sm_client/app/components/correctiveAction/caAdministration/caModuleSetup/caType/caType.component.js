// LINT_TAG 681BF466481365B0729AF4D3DD2744A07FA1B7DBB9F084C5340F9B881129BAEF
'use strict';
import template from './caType.html-modified.js';
import controller from './caTypeState.controller';

let caTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeComponent;