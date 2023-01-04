// LINT_TAG FED76111CF73D81E41B942C8A71534CDBFAA5403BFD85D606FCDFAF8AA41D201
'use strict';
import template from './caLoginIdRelation.html-modified.js';
import controller from './caLoginIdRelation.controller';

let caLoginIdRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caLoginIdRelationComponent;
