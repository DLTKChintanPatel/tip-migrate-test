// LINT_TAG 92F1A9683F59FC927E4118647906A8EC815EEDE0EB2D9ACD7FBE552C9D08F21C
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