// LINT_TAG D4B8AE77AD2798F70A708E55720219939FCC3B06B65AB31414134CB694034F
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