// LINT_TAG 4B45BE096934FBC82C5B3F7ABC6866D125543C35420F5C99504E005FB7DD3964
'use strict';
import template from './caLoginIdRelation.html!text';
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
