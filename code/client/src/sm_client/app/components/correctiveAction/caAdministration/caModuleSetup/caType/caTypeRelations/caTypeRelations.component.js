// LINT_TAG 9ACE8757F9B40E2409CE2BD690909BD5A6A943DD4C7D826339F370FFB303FED6
'use strict';
import template from './caTypeRelations.html!text';
import controller from './caTypeRelations.controller';

let caTypeRelationsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeRelationsComponent;