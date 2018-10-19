// LINT_TAG 3F7D684DAEA71925FF404202B2D844349CDDAFC1E1C9A2619786663DBE03EDA6
'use strict';
import template from './chLoginIdRelation.html!text';
import controller from './chLoginIdRelation.controller';

let chLoginIdRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chLoginIdRelationComponent;
