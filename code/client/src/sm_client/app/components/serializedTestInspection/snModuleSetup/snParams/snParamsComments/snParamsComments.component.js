// LINT_TAG 4F16CF2966C0FDF1702710B1F751033CC1CDDFDC8B06CC9BB399BE783A530550
'use strict';
import template from './snParamsComments.html-modified.js';
import controller from './snParamsComments.controller';

let snParamsCommentsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default snParamsCommentsComponent;
