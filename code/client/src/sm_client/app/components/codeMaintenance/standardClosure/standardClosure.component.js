// LINT_TAG DF7AA0DB5EE56808D97946297045F92C90CD285473CA98AF2ACACF06AE9FDF51
'use strict';
import template from './standardClosure.html-modified.js';
import controller from './standardClosure.controller';

let standardClosureComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardClosureComponent;