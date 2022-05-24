// LINT_TAG 16DC8B5DB406E5DEEE6A0F77FA7892AE207ECB26C1E818F048A33EADC176434F
'use strict';
import template from './tmLoginIdRelation.html-modified.js';
import controller from './tmLoginIdRelation.controller';

let tmLoginIdRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmLoginIdRelationComponent;
