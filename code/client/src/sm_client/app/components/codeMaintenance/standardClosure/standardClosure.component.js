// LINT_TAG 83B591E0F10F0025D570153D0DF88914BC2B37CB384C142418D3BBCEF9A5A63
'use strict';
import template from './standardClosure.html!text';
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